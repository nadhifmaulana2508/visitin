<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DummyUserSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment(config('dummy-users.enabled_environments', []))) {
            return;
        }

        foreach (config('dummy-users.users', []) as $syntheticKey => $definition) {
            $user = User::query()->firstOrNew(['synthetic_key' => $syntheticKey]);

            if (! $user->exists) {
                $user->password = Hash::make(Str::random(64));
            }

            $user->fill([
                'name' => $definition['name'],
                'email' => $definition['email'],
                'is_synthetic' => true,
            ]);
            $user->save();
            $user->syncRoles([$definition['role']]);
        }
    }
}
