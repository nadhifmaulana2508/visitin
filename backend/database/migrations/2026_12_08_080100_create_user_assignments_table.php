<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->restrictOnDelete();
            $table->string('assignment_type', 64);
            $table->string('source', 64);
            $table->string('external_id', 191);
            $table->timestamp('starts_at');
            $table->timestamp('ends_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'assignment_type', 'starts_at', 'ends_at'], 'user_assignments_active_scope_index');
            $table->index(['source', 'assignment_type', 'external_id'], 'user_assignments_external_lookup_index');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_assignments');
    }
};
