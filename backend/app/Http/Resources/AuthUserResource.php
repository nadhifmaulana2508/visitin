<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Arr;

class AuthUserResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        $roleCode = $this->resource->roles->first()?->name;
        $role = $roleCode === null ? null : Arr::get(config('roles.definitions', []), $roleCode);

        abort_unless($role !== null, 403);

        return [
            'id' => $this->synthetic_key ?? (string) $this->getKey(),
            'name' => $this->name,
            'role' => [
                'code' => $roleCode,
                'label' => $role['label'],
            ],
        ];
    }
}
