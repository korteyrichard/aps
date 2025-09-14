<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Redirect to login if not authenticated
Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route(auth()->user()->role === 'admin' ? 'admin.dashboard' : 'dashboard');
    }
    return redirect()->route('login');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Regular user dashboard
    Route::get('dashboard', function () {
        if (auth()->user()->role === 'admin') {
            return redirect()->route('admin.dashboard');
        }
        return Inertia::render('dashboard', [
            'flash' => [
                'error' => session('error')
            ]
        ]);
    })->name('dashboard');
});

// Admin Routes - Protected by is_admin middleware
Route::middleware(['auth', 'verified', 'is_admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');
    
    // Student Management
    Route::resource('students', App\Http\Controllers\Admin\StudentsController::class);
    
    // Teacher Management
    Route::resource('teachers', App\Http\Controllers\Admin\TeachersController::class);
    
    // Classroom Management
    Route::resource('classrooms', App\Http\Controllers\Admin\ClassroomsController::class);
    
    // Subject Management
    Route::resource('subjects', App\Http\Controllers\Admin\SubjectsController::class);
    
    // Fee Management
    Route::resource('fees', App\Http\Controllers\Admin\FeeTypesController::class);
    
    // Bill Management
    Route::resource('bills', App\Http\Controllers\Admin\BillsController::class);
    Route::get('bills/{bill}/print', [App\Http\Controllers\Admin\BillsController::class, 'printBill'])->name('bills.print');
    Route::post('bills/{bill}/pay', [App\Http\Controllers\Admin\BillsController::class, 'markAsPaid'])->name('bills.pay');
    
    // Payment Management
    Route::resource('payments', App\Http\Controllers\Admin\PaymentsController::class);
    Route::get('payments/{payment}/receipt', [App\Http\Controllers\Admin\PaymentsController::class, 'generateReceipt'])->name('payments.receipt');
    
    // Academic Year Management
    Route::resource('academic-years', App\Http\Controllers\Admin\AcademicYearController::class);

    // Expense Management
    Route::resource('expenses', App\Http\Controllers\Admin\ExpensesController::class);
    
    // Student Bill Generation
    Route::get('students/{student}/bill', [App\Http\Controllers\Admin\StudentsController::class, 'generateBill'])->name('students.bill');
    Route::post('students/{student}/assign-bill', [App\Http\Controllers\Admin\StudentsController::class, 'assignBill'])->name('students.assignBill');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
