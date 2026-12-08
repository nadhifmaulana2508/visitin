<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        foreach (config('roles.definitions', []) as $roleCode => $definition) {
            $role = Role::findOrCreate($roleCode, 'web');
            $permissionNames = $definition['permissions'];

            foreach ($permissionNames as $permissionName) {
                Permission::findOrCreate($permissionName, 'web');
            }

            $role->syncPermissions($permissionNames);
        }
    }
}
