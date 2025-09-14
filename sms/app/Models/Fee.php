<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Fee extends Model
{
    protected $table = 'fees';

    protected $fillable = [
    'name',
    'amount',
    'description',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
    ];

    public function classroom(): BelongsTo
    {
        return $this->belongsTo(Classroom::class);
    }
}
