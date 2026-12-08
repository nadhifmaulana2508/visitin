<?php

namespace Database\Seeders;

use App\Models\Branch;
use Illuminate\Database\Seeder;

class BranchSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment(['local', 'testing'])) {
            return;
        }

        Branch::query()->updateOrCreate(
            ['code' => 'BRANCH-DEMO'],
            ['name' => 'Demo Branch', 'is_active' => true],
        );
    }
}
