<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
    // No-op migration: changes were merged into the original create migrations.
    // This migration is retained as a historical file but intentionally does nothing
    // to avoid dropping or altering tables during a fresh migration run.
    }

    public function down(): void
    {
    // No-op down: nothing to reverse here.
    }
};