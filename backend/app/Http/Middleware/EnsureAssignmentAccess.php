<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAssignmentAccess
{
    public function handle(Request $request, Closure $next, string $assignmentType, string $routeParameter): Response
    {
        $user = $request->user();
        abort_unless($user instanceof User, 401);

        $assignedRecord = $request->route($routeParameter);
        $externalId = $assignedRecord instanceof Model ? $assignedRecord->getKey() : $assignedRecord;
        abort_unless(is_string($externalId) || is_int($externalId), 404);
        abort_unless($user->hasActiveAssignment($assignmentType, (string) $externalId), 403);

        return $next($request);
    }
}
