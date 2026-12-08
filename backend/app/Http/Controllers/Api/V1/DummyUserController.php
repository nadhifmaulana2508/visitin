<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\AuthUserResource;
use App\Models\User;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class DummyUserController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $users = User::query()
            ->with('roles')
            ->where('is_synthetic', true)
            ->whereNotNull('synthetic_key')
            ->orderBy('id')
            ->get();

        return AuthUserResource::collection($users);
    }
}
