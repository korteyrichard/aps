<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Student;
use App\Models\Fee;
use App\Services\PdfService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PaymentsController extends Controller
{
    public function index()
    {
        $payments = Payment::with(['student', 'bill.student'])
            ->latest()
            ->paginate(10);

        return Inertia::render('Admin/Payments/Index', [
            'payments' => $payments
        ]);
    }

    public function create()
    {
        $students = Student::with('classroom')->get();
        $bills = 
            \App\Models\Bill::with('student')
            ->where('payment_status', '!=', 'paid')
            ->get();

        return Inertia::render('Admin/Payments/Create', [
            'students' => $students,
            'bills' => $bills
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'bill_id' => 'required|exists:bills,id',
            'amount_paid' => 'required|numeric|min:0',
            'payment_date' => 'required|date',
        ]);

        try {
            \DB::beginTransaction();

            // Ensure the amount is a proper decimal
            $validated['amount_paid'] = floatval($validated['amount_paid']);
            
            // Create the payment
            $payment = Payment::create($validated);

            // Update bill's payment status and outstanding balance
            $bill = \App\Models\Bill::find($validated['bill_id']);
            $outstandingBefore = $bill->calculateOutstandingBalance();
            
            // Record payment
            $bill->payments()->save($payment);
            
            // Check if bill is fully paid
            $outstandingAfter = $bill->calculateOutstandingBalance();
            $bill->payment_status = $outstandingAfter <= 0 ? 'paid' : ($outstandingAfter < $outstandingBefore ? 'partial' : 'unpaid');
            $bill->outstanding_balance = number_format($outstandingAfter, 2, '.', '');
            $bill->save();

            // Update student's financial summary
            $payment->student->updateFinancialSummary();

            \DB::commit();
            return redirect()->route('admin.payments.index')
                ->with('success', 'Payment recorded successfully.');
        } catch (\Exception $e) {
            \DB::rollBack();
            return back()->withErrors(['error' => 'Failed to record payment: ' . $e->getMessage()]);
        }
    }

    public function edit(Payment $payment)
    {
        $students = Student::with('classroom')->get();
        $fees = Fee::with('classroom')->get();
        return Inertia::render('Admin/Payments/Edit', [
            'payment' => $payment,
            'students' => $students,
            'fees' => $fees
        ]);
    }

    public function update(Request $request, Payment $payment)
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'bill_id' => 'required|exists:bills,id',
            'amount_paid' => 'required|numeric|min:0',
            'payment_date' => 'required|date',
        ]);

        try {
            \DB::beginTransaction();

            // Store the old amount and bill for recalculation
            $oldAmount = $payment->amount_paid;
            $oldBill = $payment->bill;

            // Format the new amount properly
            $validated['amount_paid'] = number_format($validated['amount_paid'], 2, '.', '');
            
            // Update the payment
            $payment->update($validated);

            // If bill changed, update both old and new bills
            if ($oldBill->id != $validated['bill_id']) {
                // Update old bill
                $oldBill->payment_status = $oldBill->calculateOutstandingBalance() > 0 ? 'partial' : 'paid';
                $oldBill->outstanding_balance = number_format($oldBill->calculateOutstandingBalance(), 2, '.', '');
                $oldBill->save();

                // Update new bill
                $newBill = \App\Models\Bill::find($validated['bill_id']);
                $newBill->payment_status = $newBill->calculateOutstandingBalance() > 0 ? 'partial' : 'paid';
                $newBill->outstanding_balance = number_format($newBill->calculateOutstandingBalance(), 2, '.', '');
                $newBill->save();
            } else {
                // Update current bill
                $payment->bill->payment_status = $payment->bill->calculateOutstandingBalance() > 0 ? 'partial' : 'paid';
                $payment->bill->outstanding_balance = number_format($payment->bill->calculateOutstandingBalance(), 2, '.', '');
                $payment->bill->save();
            }

            // Update student's financial summary
            $payment->student->updateFinancialSummary();

            \DB::commit();
            return redirect()->route('admin.payments.index')
                ->with('success', 'Payment updated successfully.');
        } catch (\Exception $e) {
            \DB::rollBack();
            return back()->withErrors(['error' => 'Failed to update payment: ' . $e->getMessage()]);
        }
    }

    public function destroy(Payment $payment)
    {
        $payment->delete();
        return redirect()->route('admin.payments.index')
            ->with('success', 'Payment deleted successfully.');
    }

    public function generateReceipt(Payment $payment, PdfService $pdfService)
    {
        $data = $pdfService->getReceiptData($payment);
        return view('pdf.receipt', $data);
    }
}
