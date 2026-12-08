<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('synthetic_key')->nullable()->unique()->after('id');
            $table->boolean('is_synthetic')->default(false)->after('synthetic_key');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['synthetic_key']);
            $table->dropColumn(['synthetic_key', 'is_synthetic']);
        });
    }
};
