<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Classroom;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassroomsController extends Controller
{
    public function index()
    {
        $classrooms = Classroom::with(['classTeacher', 'students', 'subjects'])
            ->withCount(['students', 'subjects'])
            ->paginate(10);

        return Inertia::render('Admin/Classrooms/Index', [
            'classrooms' => $classrooms
        ]);
    }

    public function create()
    {
        $teachers = Teacher::all();
        return Inertia::render('Admin/Classrooms/Create', [
            'teachers' => $teachers
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:classrooms',
            'class_teacher_id' => 'nullable|exists:teachers,id',
        ]);

        Classroom::create($validated);

        return redirect()->route('admin.classrooms.index')
            ->with('success', 'Classroom created successfully.');
    }

    public function show(Classroom $classroom)
    {
        $classroom->load(['classTeacher', 'students', 'subjects.teacher', 'fees']);
        return Inertia::render('Admin/Classrooms/Show', [
            'classroom' => $classroom
        ]);
    }

    public function edit(Classroom $classroom)
    {
        $teachers = Teacher::all();
        return Inertia::render('Admin/Classrooms/Edit', [
            'classroom' => $classroom,
            'teachers' => $teachers
        ]);
    }

    public function update(Request $request, Classroom $classroom)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:classrooms,name,' . $classroom->id,
            'class_teacher_id' => 'nullable|exists:teachers,id',
        ]);

        $classroom->update($validated);

        return redirect()->route('admin.classrooms.index')
            ->with('success', 'Classroom updated successfully.');
    }

    public function destroy(Classroom $classroom)
    {
        $classroom->delete();
        return redirect()->route('admin.classrooms.index')
            ->with('success', 'Classroom deleted successfully.');
    }
}
