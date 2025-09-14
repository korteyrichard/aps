<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
    // No-op: fee->classroom mapping is not used in the simplified fees model
    }

    public function down(): void
    {
    // No-op
    }
};