<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Bill;
use App\Models\Student;
use App\Models\Fee;
use App\Models\AcademicYear;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BillsController extends Controller
{
    public function index(Request $request)
    {
    $query = Bill::with(['student', 'fees']);

        if ($request->student) {
            $query->whereHas('student', function ($q) use ($request) {
                $q->where('first_name', 'like', "%{$request->student}%")
                  ->orWhere('last_name', 'like', "%{$request->student}%");
            });
        }

        if ($request->payment_status) {
            $query->where('payment_status', $request->payment_status);
        }

        if ($request->date_from) {
            $query->whereDate('due_date', '>=', $request->date_from);
        }

        if ($request->date_to) {
            $query->whereDate('due_date', '<=', $request->date_to);
        }

        $bills = $query->latest()->paginate(10);

        return Inertia::render('Admin/Bills/Index', [
            'bills' => $bills,
            'filters' => $request->only(['student', 'payment_status', 'date_from', 'date_to']),
        ]);
    }

    public function create()
    {
        $students = Student::with('classroom')->get();
        $fees = Fee::all();
        $academicYears = AcademicYear::orderBy('start_date', 'desc')->get();
        $areas = ['Academic', 'Sports', 'Laboratory', 'Transport', 'Library', 'Examination'];

        return Inertia::render('Admin/Bills/Create', [
            'students' => $students,
            'fees' => $fees,
            'academicYears' => $academicYears,
            'areas' => $areas,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'academic_year_id' => 'required|exists:academic_years,id',
            'term' => 'required|string|max:255',
            'areas' => 'array',
            'areas.*' => 'string',
            'description' => 'required|string|max:255',
            'due_date' => 'required|date',
            'fees' => 'required|array|min:1',
            'fees.*.fee_id' => 'nullable|exists:fees,id',
            'fees.*.description' => 'required|string|max:255',
            'fees.*.amount' => 'required|numeric|min:0',
        ]);

        // Calculate total amount from provided fees
        $totalAmount = collect($validated['fees'])->sum('amount');

        // Get previous outstanding balance
        $previousOutstanding = Bill::where('student_id', $validated['student_id'])
            ->where('payment_status', '!=', 'paid')
            ->sum('outstanding_balance');

        $bill = Bill::create([
            'student_id' => $validated['student_id'],
            'academic_year_id' => $validated['academic_year_id'],
            'term' => $validated['term'],
            'areas' => $validated['areas'] ?? [],
            'amount' => $totalAmount + $previousOutstanding,
            'description' => $validated['description'],
            'due_date' => $validated['due_date'],
            'outstanding_balance' => $previousOutstanding,
        ]);

        // Persist individual fees for this bill
        foreach ($validated['fees'] as $fee) {
            $bill->fees()->create([
                'fee_id' => $fee['fee_id'] ?? null,
                'description' => $fee['description'],
                'amount' => $fee['amount'],
            ]);
        }

        return redirect()->route('admin.bills.index')->with('success', 'Bill created successfully.');
    }

    public function edit(Bill $bill)
    {
        $students = Student::with('classroom')->get();
        $fees = Fee::all();
        $areas = ['Academic', 'Sports', 'Laboratory', 'Transport', 'Library', 'Examination'];
        $bill->load(['student', 'fees']);

        return Inertia::render('Admin/Bills/Edit', [
            'bill' => $bill,
            'students' => $students,
            'fees' => $fees,
            'areas' => $areas,
        ]);
    }

    public function update(Request $request, Bill $bill)
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'term' => 'required|string|max:255',
            'areas' => 'array',
            'areas.*' => 'string',
            'description' => 'required|string|max:255',
            'due_date' => 'required|date',
            'payment_status' => 'required|in:unpaid,partial,paid',
            'fees' => 'required|array|min:1',
            'fees.*.fee_id' => 'nullable|exists:fees,id',
            'fees.*.description' => 'required|string|max:255',
            'fees.*.amount' => 'required|numeric|min:0',
        ]);
        // Calculate total amount
        $totalAmount = collect($validated['fees'])->sum('amount');

        $bill->update([
            'student_id' => $validated['student_id'],
            'term' => $validated['term'],
            'areas' => $validated['areas'] ?? [],
            'amount' => $totalAmount + $bill->outstanding_balance,
            'description' => $validated['description'],
            'due_date' => $validated['due_date'],
            'payment_status' => $validated['payment_status'],
        ]);

        // Sync individual fees: delete existing and recreate
        $bill->fees()->delete();
        foreach ($validated['fees'] as $fee) {
            $bill->fees()->create([
                'fee_id' => $fee['fee_id'] ?? null,
                'description' => $fee['description'],
                'amount' => $fee['amount'],
            ]);
        }

        return redirect()->route('admin.bills.index')->with('success', 'Bill updated successfully.');
    }

    public function destroy(Bill $bill)
    {
    $bill->fees()->delete();
        $bill->delete();

        return redirect()->route('admin.bills.index')->with('success', 'Bill deleted successfully.');
    }

    public function markAsPaid(Bill $bill)
    {
        try {
            \DB::beginTransaction();
            
            // Calculate the outstanding amount as a properly formatted decimal
            $outstandingAmount = number_format($bill->calculateOutstandingBalance(), 2, '.', '');

            // Create the payment record
            $payment = $bill->payments()->create([
                'student_id' => $bill->student_id,
                'amount_paid' => $outstandingAmount,
                'payment_date' => now()
            ]);

            // Update bill status
            $bill->update([
                'payment_status' => 'paid',
                'outstanding_balance' => '0.00'
            ]);

            // Update student's financial summary
            if ($payment) {
                $payment->student->updateFinancialSummary();
            }

            \DB::commit();
            return back()->with('success', 'Bill marked as paid successfully.');
            
        } catch (\Exception $e) {
            \DB::rollBack();
            return back()->with('error', 'Failed to process payment: ' . $e->getMessage());
        }
    }

    public function printBill(Bill $bill)
    {
        $bill->load(['student.classroom', 'fees', 'payments']);
        
        $data = [
            'bill_number' => 'BILL-' . str_pad($bill->id, 6, '0', STR_PAD_LEFT),
            'date' => now()->format('Y-m-d'),
            'student' => $bill->student,
            'fees' => $bill->fees,
            'total_amount' => $bill->amount,
            'paid_amount' => $bill->payments->sum('amount_paid'),
            'balance' => $bill->calculateOutstandingBalance(),
            'outstanding_balance' => $bill->outstanding_balance,
            'total_due' => $bill->calculateOutstandingBalance() + $bill->outstanding_balance
        ];

        return view('pdf.bill', $data);
    }
}