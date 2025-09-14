<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\Classroom;
use App\Models\Subject;
use App\Models\FeeType;
use App\Models\Payment;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'students' => Student::count(),
            'teachers' => Teacher::count(),
            'classrooms' => Classroom::count(),
            'subjects' => Subject::count(),
            'fees' => FeeType::count(),
        ];

        $recentPayments = Payment::with(['student.classroom', 'bill'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($payment) {
                return [
                    'id' => $payment->id,
                    'amount_paid' => number_format($payment->amount_paid, 2),
                    'payment_date' => $payment->payment_date,
                    'student' => $payment->student,
                    'fee' => [
                        'description' => $payment->bill->description,
                        'classroom' => [
                            'name' => $payment->student->classroom->name
                        ]
                    ],
                ];
            });

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentPayments' => $recentPayments,
        ]);
    }
}
