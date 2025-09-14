<?php

namespace App\Services;

use App\Models\Payment;
use App\Models\Student;
use App\Models\Fee;

class PdfService
{
    public function getReceiptData(Payment $payment)
    {
        $payment->load(['student.classroom', 'bill']);
        
        return [
            'payment' => $payment,
            'receipt_number' => 'RCP-' . str_pad($payment->id, 6, '0', STR_PAD_LEFT),
            'date' => now()->format('Y-m-d H:i:s')
        ];
    }

    public function getBillData(Student $student, array $feeIds = [])
    {
        $student->load(['classroom', 'payments', 'bills']);
        
        $fees = empty($feeIds) 
            ? Fee::where('classroom_id', $student->classroom_id)->get()
            : Fee::whereIn('id', $feeIds)->get();

        $totalAmount = $fees->sum('amount');
        $paidAmount = $student->payments()->whereIn('fee_id', $fees->pluck('id'))->sum('amount_paid');
        
        // Get previous outstanding balance
        $previousOutstanding = $student->bills()
            ->where('payment_status', '!=', 'paid')
            ->sum('outstanding_balance');
        $balance = $totalAmount - $paidAmount;

        return [
            'student' => $student,
            'fees' => $fees,
            'total_amount' => $totalAmount,
            'paid_amount' => $paidAmount,
            'balance' => $balance,
            'outstanding_balance' => $previousOutstanding,
            'total_due' => $balance + $previousOutstanding,
            'bill_number' => 'BILL-' . str_pad($student->id, 6, '0', STR_PAD_LEFT),
            'date' => now()->format('Y-m-d')
        ];
    }
}