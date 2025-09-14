<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
    // No-op: legacy pivot table for fee types. New implementation uses bill_fees table.
    }

    public function down(): void
    {
    // No-op
    }
};