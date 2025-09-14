<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\Classroom;
use App\Services\PdfService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentsController extends Controller
{
    public function index(Request $request)
    {
        $query = Student::with('classroom');

        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('first_name', 'like', '%' . $request->search . '%')
                  ->orWhere('last_name', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%');
            });
        }

        if ($request->classroom_id) {
            $query->where('classroom_id', $request->classroom_id);
        }

        $students = $query->paginate(10)->withQueryString();
        $classrooms = Classroom::all();

        return Inertia::render('Admin/Students/Index', [
            'students' => $students,
            'classrooms' => $classrooms,
            'filters' => $request->only(['search', 'classroom_id'])
        ]);
    }

    public function create()
    {
        $classrooms = Classroom::all();
        return Inertia::render('Admin/Students/Create', [
            'classrooms' => $classrooms
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'gender' => 'required|in:male,female',
            'dob' => 'required|date',
            'address' => 'required|string',
            'email' => 'required|email|unique:students',
            'phone' => 'required|string',
            'classroom_id' => 'required|exists:classrooms,id',
            'parent_name' => 'required|string|max:255',
            'parent_contact' => 'required|string',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo'] = $request->file('photo')->store('students', 'public');
        }

        Student::create($validated);

        return redirect()->route('admin.students.index')
            ->with('success', 'Student created successfully.');
    }

    public function show(Student $student)
    {
        $student->load(['classroom', 'bills', 'payments.bill']);

        // available template bills (bills without student_id)
        $availableBills = \App\Models\Bill::whereNull('student_id')->latest()->get();

        return Inertia::render('Admin/Students/Show', [
            'student' => $student,
            'availableBills' => $availableBills,
        ]);
    }

    public function assignBill(Student $student, Request $request)
    {
        $validated = $request->validate([
            'bill_id' => 'required|exists:bills,id',
        ]);

        $source = \App\Models\Bill::with('fees')->findOrFail($validated['bill_id']);

        // compute previous outstanding for the target student
        $previousOutstanding = \App\Models\Bill::where('student_id', $student->id)
            ->where('payment_status', '!=', 'paid')
            ->sum('outstanding_balance');

        // duplicate the bill for the student
        $newBill = \App\Models\Bill::create([
            'student_id' => $student->id,
            'term' => $source->term,
            'areas' => $source->areas,
            'amount' => $source->amount + $previousOutstanding,
            'description' => $source->description,
            'due_date' => $source->due_date,
            'outstanding_balance' => $previousOutstanding,
        ]);

        foreach ($source->fees as $fee) {
            $newBill->fees()->create([
                'fee_id' => $fee->fee_id,
                'description' => $fee->description,
                'amount' => $fee->amount,
            ]);
        }

        $student->updateFinancialSummary();
        return redirect()->route('admin.students.show', $student->id)->with('success', 'Bill assigned to student.');
    }

    public function edit(Student $student)
    {
        $classrooms = Classroom::all();
        return Inertia::render('Admin/Students/Edit', [
            'student' => $student,
            'classrooms' => $classrooms
        ]);
    }

    public function update(Request $request, Student $student)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'gender' => 'required|in:male,female',
            'dob' => 'required|date',
            'address' => 'required|string',
            'email' => 'required|email|unique:students,email,' . $student->id,
            'phone' => 'required|string',
            'classroom_id' => 'required|exists:classrooms,id',
            'parent_name' => 'required|string|max:255',
            'parent_contact' => 'required|string',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            if ($student->photo) {
                \Storage::disk('public')->delete($student->photo);
            }
            $validated['photo'] = $request->file('photo')->store('students', 'public');
        }

        $student->update($validated);

        return redirect()->route('admin.students.index')
            ->with('success', 'Student updated successfully.');
    }

    public function destroy(Student $student)
    {
        $student->delete();
        return redirect()->route('admin.students.index')
            ->with('success', 'Student deleted successfully.');
    }

    public function generateBill(Student $student, Request $request, PdfService $pdfService)
    {
        $feeIds = $request->input('fee_ids', []);
        $data = $pdfService->getBillData($student, $feeIds);
        return view('pdf.bill', $data);
    }
}
