<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Subject;
use App\Models\Classroom;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubjectsController extends Controller
{
    public function index()
    {
        $subjects = Subject::with(['classroom', 'teachers'])
            ->paginate(10);

        return Inertia::render('Admin/Subjects/Index', [
            'subjects' => $subjects
        ]);
    }

    public function create()
    {
        $classrooms = Classroom::all();
        $teachers = Teacher::all();
        return Inertia::render('Admin/Subjects/Create', [
            'classrooms' => $classrooms,
            'teachers' => $teachers
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'classroom_id' => 'required|exists:classrooms,id',
            'teacher_ids' => 'required|array',
            'teacher_ids.*' => 'exists:teachers,id',
        ]);

        $subject = Subject::create([
            'name' => $validated['name'],
            'classroom_id' => $validated['classroom_id'],
        ]);

        $subject->teachers()->attach($validated['teacher_ids']);

        return redirect()->route('admin.subjects.index')
            ->with('success', 'Subject created successfully.');
    }

    public function edit(Subject $subject)
    {
        $subject->load('teachers');
        $classrooms = Classroom::all();
        $teachers = Teacher::all();
        return Inertia::render('Admin/Subjects/Edit', [
            'subject' => $subject,
            'classrooms' => $classrooms,
            'teachers' => $teachers
        ]);
    }

    public function update(Request $request, Subject $subject)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'classroom_id' => 'required|exists:classrooms,id',
            'teacher_ids' => 'required|array',
            'teacher_ids.*' => 'exists:teachers,id',
        ]);

        $subject->update([
            'name' => $validated['name'],
            'classroom_id' => $validated['classroom_id'],
        ]);

        $subject->teachers()->sync($validated['teacher_ids']);

        return redirect()->route('admin.subjects.index')
            ->with('success', 'Subject updated successfully.');
    }

    public function destroy(Subject $subject)
    {
        $subject->delete();
        return redirect()->route('admin.subjects.index')
            ->with('success', 'Subject deleted successfully.');
    }
}
