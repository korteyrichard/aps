<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Teacher;
use App\Models\Classroom;
use App\Models\Student;
use App\Models\Subject;

use App\Models\FeeType;
use App\Models\Bill;
use App\Models\Payment;
use Carbon\Carbon;

class SchoolManagementSeeder extends Seeder
{
    public function run(): void
    {
        // Create Teachers
        $teachers = [
            ['first_name' => 'John', 'last_name' => 'Smith', 'gender' => 'male', 'email' => 'john.smith@school.com', 'phone' => '123-456-7890', 'address' => '123 Main St', 'hire_date' => '2020-01-15', 'qualifications' => 'M.Ed in Mathematics'],
            ['first_name' => 'Sarah', 'last_name' => 'Johnson', 'gender' => 'female', 'email' => 'sarah.johnson@school.com', 'phone' => '123-456-7891', 'address' => '456 Oak Ave', 'hire_date' => '2019-08-20', 'qualifications' => 'B.A in English Literature'],
            ['first_name' => 'Michael', 'last_name' => 'Brown', 'gender' => 'male', 'email' => 'michael.brown@school.com', 'phone' => '123-456-7892', 'address' => '789 Pine St', 'hire_date' => '2021-03-10', 'qualifications' => 'M.S in Physics'],
            ['first_name' => 'Emily', 'last_name' => 'Davis', 'gender' => 'female', 'email' => 'emily.davis@school.com', 'phone' => '123-456-7893', 'address' => '321 Elm St', 'hire_date' => '2020-09-05', 'qualifications' => 'B.S in Chemistry'],
            ['first_name' => 'Robert', 'last_name' => 'Wilson', 'gender' => 'male', 'email' => 'robert.wilson@school.com', 'phone' => '123-456-7894', 'address' => '654 Maple Ave', 'hire_date' => '2018-11-12', 'qualifications' => 'M.A in History'],
        ];

        foreach ($teachers as $teacherData) {
            Teacher::create($teacherData);
        }

        // Create Classrooms
        $classrooms = [
            ['name' => 'Grade 1A', 'class_teacher_id' => 1],
            ['name' => 'Grade 2A', 'class_teacher_id' => 2],
            ['name' => 'Grade 3A', 'class_teacher_id' => 3],
            ['name' => 'Grade 4A', 'class_teacher_id' => 4],
            ['name' => 'Grade 5A', 'class_teacher_id' => 5],
        ];

        foreach ($classrooms as $classroomData) {
            Classroom::create($classroomData);
        }

        // Create Students
        $students = [
            ['first_name' => 'Alice', 'last_name' => 'Anderson', 'gender' => 'female', 'dob' => '2015-03-15', 'address' => '111 Student St', 'email' => 'alice.anderson@student.com', 'phone' => '555-0001', 'classroom_id' => 1, 'parent_name' => 'Mark Anderson', 'parent_contact' => '555-1001'],
            ['first_name' => 'Bob', 'last_name' => 'Baker', 'gender' => 'male', 'dob' => '2014-07-22', 'address' => '222 Student Ave', 'email' => 'bob.baker@student.com', 'phone' => '555-0002', 'classroom_id' => 2, 'parent_name' => 'Lisa Baker', 'parent_contact' => '555-1002'],
            ['first_name' => 'Carol', 'last_name' => 'Clark', 'gender' => 'female', 'dob' => '2013-11-08', 'address' => '333 Student Blvd', 'email' => 'carol.clark@student.com', 'phone' => '555-0003', 'classroom_id' => 3, 'parent_name' => 'David Clark', 'parent_contact' => '555-1003'],
            ['first_name' => 'Daniel', 'last_name' => 'Davis', 'gender' => 'male', 'dob' => '2012-05-30', 'address' => '444 Student Rd', 'email' => 'daniel.davis@student.com', 'phone' => '555-0004', 'classroom_id' => 4, 'parent_name' => 'Jennifer Davis', 'parent_contact' => '555-1004'],
            ['first_name' => 'Emma', 'last_name' => 'Evans', 'gender' => 'female', 'dob' => '2011-09-12', 'address' => '555 Student Way', 'email' => 'emma.evans@student.com', 'phone' => '555-0005', 'classroom_id' => 5, 'parent_name' => 'Thomas Evans', 'parent_contact' => '555-1005'],
        ];

        foreach ($students as $studentData) {
            Student::create($studentData);
        }

        // Create Subjects
        $subjects = [
            ['name' => 'Mathematics', 'classroom_id' => 1],
            ['name' => 'English', 'classroom_id' => 1],
            ['name' => 'Science', 'classroom_id' => 2],
            ['name' => 'History', 'classroom_id' => 3],
            ['name' => 'Chemistry', 'classroom_id' => 4],
            ['name' => 'Physics', 'classroom_id' => 5],
        ];

        foreach ($subjects as $subjectData) {
            Subject::create($subjectData);
        }

        // Attach teachers to subjects (many-to-many)
        $subjectTeacherMappings = [
            1 => [1, 3], // Mathematics taught by John Smith and Michael Brown
            2 => [2], // English taught by Sarah Johnson
            3 => [3, 4], // Science taught by Michael Brown and Emily Davis
            4 => [5], // History taught by Robert Wilson
            5 => [4], // Chemistry taught by Emily Davis
            6 => [3], // Physics taught by Michael Brown
        ];

        foreach ($subjectTeacherMappings as $subjectId => $teacherIds) {
            $subject = Subject::find($subjectId);
            $subject->teachers()->attach($teacherIds);
        }



        // Create Fee Types
        $feeTypes = [
            ['name' => 'Tuition Fee', 'description' => 'Monthly tuition fee', 'amount' => 500.00, 'is_active' => true],
            ['name' => 'Library Fee', 'description' => 'Library access and book rental fee', 'amount' => 50.00, 'is_active' => true],
            ['name' => 'Lab Fee', 'description' => 'Science laboratory usage fee', 'amount' => 100.00, 'is_active' => true],
            ['name' => 'Sports Fee', 'description' => 'Sports activities and equipment fee', 'amount' => 75.00, 'is_active' => true],
            ['name' => 'Transport Fee', 'description' => 'School bus transportation fee', 'amount' => 150.00, 'is_active' => true],
            ['name' => 'Exam Fee', 'description' => 'Examination and assessment fee', 'amount' => 25.00, 'is_active' => true],
        ];

        foreach ($feeTypes as $feeTypeData) {
            FeeType::create($feeTypeData);
        }

        // Assign fee types to classrooms (many-to-many)
        $feeTypeClassroomMappings = [
            1 => [1, 2, 3, 4, 5], // Tuition Fee for all classes
            2 => [1, 2, 3, 4, 5], // Library Fee for all classes
            3 => [3, 4, 5], // Lab Fee for higher grades only
            4 => [1, 2, 3, 4, 5], // Sports Fee for all classes
            5 => [1, 2, 3, 4, 5], // Transport Fee for all classes
            6 => [3, 4, 5], // Exam Fee for higher grades only
        ];

        foreach ($feeTypeClassroomMappings as $feeTypeId => $classroomIds) {
            $feeType = FeeType::find($feeTypeId);
            $feeType->classrooms()->attach($classroomIds);
        }

        // Create sample bills with multiple fee types and areas
        $bills = [
            [
                'student_id' => 1,
                'term' => 'Term 1 2024',
                'areas' => ['Academic', 'Sports'],
                'amount' => 625.00, // Tuition + Library + Sports
                'description' => 'Term 1 fees for Grade 1A student',
                'due_date' => Carbon::now()->addDays(30),
                'payment_status' => 'unpaid',
                'outstanding_balance' => 0,
                'fee_types' => [1, 2, 4], // Tuition, Library, Sports
            ],
            [
                'student_id' => 3,
                'term' => 'Term 1 2024',
                'areas' => ['Academic', 'Laboratory', 'Transport'],
                'amount' => 750.00, // Tuition + Library + Lab + Transport
                'description' => 'Term 1 fees for Grade 3A student',
                'due_date' => Carbon::now()->addDays(30),
                'payment_status' => 'unpaid',
                'outstanding_balance' => 0,
                'fee_types' => [1, 2, 3, 5], // Tuition, Library, Lab, Transport
            ],
        ];

        foreach ($bills as $billData) {
            $feeTypes = $billData['fee_types'];
            unset($billData['fee_types']);
            
            $bill = Bill::create($billData);
            
            // Attach fee types to the bill
            foreach ($feeTypes as $feeTypeId) {
                $feeType = FeeType::find($feeTypeId);
                $bill->feeTypes()->attach($feeTypeId, ['amount' => $feeType->amount]);
            }
        }

        // Create sample payments for the bills
        $payments = [
            ['student_id' => 1, 'bill_id' => 1, 'amount_paid' => 300.00, 'payment_date' => Carbon::now()->subDays(5)],
            ['student_id' => 3, 'bill_id' => 2, 'amount_paid' => 500.00, 'payment_date' => Carbon::now()->subDays(3)],
        ];

        foreach ($payments as $paymentData) {
            Payment::create($paymentData);
        }
    }
}
