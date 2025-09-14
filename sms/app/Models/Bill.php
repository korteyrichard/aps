<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\BillFee;
use Illuminate\Support\Facades\DB;

class Bill extends Model
{
    protected $fillable = [
        'student_id',
        'academic_year_id',
        'term',
        'areas',
        'amount',
        'description',
        'due_date',
        'payment_status',
        'outstanding_balance',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'outstanding_balance' => 'decimal:2',
        'due_date' => 'date',
        'areas' => 'array',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }

    public function academicYear(): BelongsTo
    {
        return $this->belongsTo(AcademicYear::class);
    }

    public function feeTypes(): BelongsToMany
    {
        return $this->belongsToMany(FeeType::class, 'bill_fee_types')
            ->withPivot('amount')
            ->withTimestamps();
    }

    public function fees(): HasMany
    {
        return $this->hasMany(BillFee::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    public function calculateOutstandingBalance(): float
    {
    $totalPaid = $this->payments()->sum('amount_paid');
    return max(0, $this->amount - $totalPaid);
    }

    public static function createWithOutstandingBalance($studentId, $term, $amount, $description, $dueDate)
    {
        // Get previous term's outstanding balance
        $previousOutstanding = static::where('student_id', $studentId)
            ->where('payment_status', '!=', 'paid')
            ->sum('outstanding_balance');
            
        return static::create([
            'student_id' => $studentId,
            'term' => $term,
            'amount' => $amount + $previousOutstanding,
            'description' => $description,
            'due_date' => $dueDate,
            'outstanding_balance' => $previousOutstanding,
        ]);
    }

    public function recalculateAmountFromFees(): void
    {
        $total = $this->fees()->sum('amount');
        $previousOutstanding = Bill::where('student_id', $this->student_id)
            ->where('id', '!=', $this->id)
            ->where('payment_status', '!=', 'paid')
            ->sum('outstanding_balance');

        $this->amount = $total + $previousOutstanding;
        $this->outstanding_balance = $previousOutstanding;
        $this->save();
    }

    public function applyPayment(float $amount): void
    {
        $payment = $this->payments()->create(['amount_paid' => $amount, 'payment_date' => now()]);
        $this->outstanding_balance = $this->calculateOutstandingBalance();
        $this->save();

        // Update student's financial summary
        $payment->student->updateFinancialSummary();
    }
}