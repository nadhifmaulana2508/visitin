<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\DummyLoginController;
use App\Http\Controllers\Api\V1\DummyUserController;
use App\Http\Middleware\EnsureDummyAuthEnabled;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::middleware([EnsureDummyAuthEnabled::class, 'throttle:60,1'])
        ->get('/dummy-users', [DummyUserController::class, 'index']);

    Route::middleware([EnsureDummyAuthEnabled::class, 'throttle:10,1'])
        ->post('/dummy-login', [DummyLoginController::class, 'store']);

    Route::middleware(['auth:sanctum', 'throttle:60,1'])->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});
