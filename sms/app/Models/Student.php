<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Student extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'gender',
        'dob',
        'address',
        'email',
        'phone',
        'classroom_id',
        'parent_name',
        'parent_contact',
        'photo',
        'total_bills',
        'total_payments',
        'outstanding_balance',
    ];

    protected $casts = [
        'dob' => 'date',
        'total_bills' => 'decimal:2',
        'total_payments' => 'decimal:2',
        'outstanding_balance' => 'decimal:2',
    ];

    public function classroom(): BelongsTo
    {
        return $this->belongsTo(Classroom::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    public function updateFinancialSummary(): void
    {
        $totalBills = number_format($this->bills()->sum('amount'), 2, '.', '');
        $totalPayments = number_format($this->payments()->sum('amount_paid'), 2, '.', '');
        $outstandingBalance = number_format($totalBills - $totalPayments, 2, '.', '');

        $this->forceFill([
            'total_bills' => $totalBills,
            'total_payments' => $totalPayments,
            'outstanding_balance' => $outstandingBalance
        ])->save();
    }

    public function bills(): HasMany
    {
        return $this->hasMany(Bill::class);
    }

    public function getPhotoUrlAttribute(): ?string
    {
        return $this->photo ? asset('storage/' . $this->photo) : null;
    }

    public function getFullNameAttribute(): string
    {
        return $this->first_name . ' ' . $this->last_name;
    }
}
