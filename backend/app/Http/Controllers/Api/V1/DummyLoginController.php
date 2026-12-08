<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\DummyLoginRequest;
use App\Http\Resources\AuthUserResource;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class DummyLoginController extends Controller
{
    public function store(DummyLoginRequest $request): AuthUserResource
    {
        abort_unless($request->hasSession(), 400);

        $user = User::query()
            ->with('roles')
            ->where('synthetic_key', $request->validated('user_id'))
            ->where('is_synthetic', true)
            ->firstOrFail();

        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return new AuthUserResource($user);
    }
}
