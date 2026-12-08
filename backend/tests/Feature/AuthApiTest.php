<?php

namespace Tests\Feature;

use App\Models\Branch;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_dummy_user_list_matches_the_approved_public_shape(): void
    {
        $this->getJson('/api/v1/auth/dummy-users')
            ->assertOk()
            ->assertExactJson([
                'data' => [
                    [
                        'id' => 'synthetic-ao-kredit',
                        'name' => 'Demo AO Kredit',
                        'role' => ['code' => 'ao_kredit', 'label' => 'AO Kredit'],
                    ],
                    [
                        'id' => 'synthetic-ao-remedial',
                        'name' => 'Demo AO Remedial',
                        'role' => ['code' => 'ao_remedial', 'label' => 'AO Remedial'],
                    ],
                    [
                        'id' => 'synthetic-administrator',
                        'name' => 'Demo Administrator',
                        'role' => ['code' => 'administrator', 'label' => 'Administrator'],
                    ],
                ],
            ]);
    }

    public function test_dummy_login_establishes_a_session_used_by_me_and_logout(): void
    {
        $this->withHeader('Origin', 'http://localhost:5173')
            ->get('/sanctum/csrf-cookie')->assertNoContent()
            ->assertCookie('XSRF-TOKEN')
            ->assertHeader('access-control-allow-origin', 'http://localhost:5173')
            ->assertHeader('access-control-allow-credentials', 'true');

        $this->postJson('/api/v1/auth/dummy-login', [
            'user_id' => 'synthetic-ao-kredit',
        ])->assertOk()->assertExactJson([
            'data' => [
                'id' => 'synthetic-ao-kredit',
                'name' => 'Demo AO Kredit',
                'role' => ['code' => 'ao_kredit', 'label' => 'AO Kredit'],
            ],
        ])->assertCookie('visitin_session');

        $this->getJson('/api/v1/auth/me')
            ->assertOk()
            ->assertJsonPath('data.id', 'synthetic-ao-kredit');

        $this->postJson('/api/v1/auth/logout')->assertNoContent();

        $response = $this->getJson('/api/v1/auth/me')
            ->assertUnauthorized()
            ->assertJsonPath('message', 'Unauthenticated.');
        $this->assertInstanceOf(\stdClass::class, json_decode($response->getContent())->errors);
    }

    public function test_auth_endpoints_reject_unauthenticated_requests_with_error_envelope(): void
    {
        $response = $this->getJson('/api/v1/auth/me')
            ->assertUnauthorized()
            ->assertJsonPath('message', 'Unauthenticated.');
        $this->assertInstanceOf(\stdClass::class, json_decode($response->getContent())->errors);

        $response = $this->postJson('/api/v1/auth/logout')
            ->assertUnauthorized()
            ->assertJsonPath('message', 'Unauthenticated.');
        $this->assertInstanceOf(\stdClass::class, json_decode($response->getContent())->errors);
    }

    public function test_dummy_login_validates_missing_and_unknown_synthetic_ids(): void
    {
        $this->withHeader('Origin', 'http://localhost:5173');

        $this->postJson('/api/v1/auth/dummy-login')
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['user_id'])
            ->assertJsonStructure(['message', 'errors']);

        $this->postJson('/api/v1/auth/dummy-login', ['user_id' => 'someone-else'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['user_id']);
    }

    public function test_dummy_login_requires_a_first_party_stateful_session(): void
    {
        $this->postJson('/api/v1/auth/dummy-login', ['user_id' => 'synthetic-ao-kredit'])
            ->assertBadRequest()
            ->assertJsonPath('message', 'Bad Request')
            ->assertJsonStructure(['message', 'errors']);
    }

    public function test_dummy_auth_is_hidden_outside_local_and_testing(): void
    {
        config(['app.env' => 'production']);

        $response = $this->getJson('/api/v1/auth/dummy-users')
            ->assertNotFound()
            ->assertJsonPath('message', 'Not Found.');
        $this->assertInstanceOf(\stdClass::class, json_decode($response->getContent())->errors);

        $this->postJson('/api/v1/auth/dummy-login', ['user_id' => 'synthetic-ao-kredit'])
            ->assertNotFound();
    }

    public function test_cors_preflight_allows_the_configured_frontend_origin(): void
    {
        $this->call('OPTIONS', '/api/v1/auth/dummy-users', [], [], [], [
            'HTTP_ORIGIN' => 'http://localhost:5173',
            'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'GET',
            'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type',
        ])->assertNoContent()
            ->assertHeader('access-control-allow-origin', 'http://localhost:5173')
            ->assertHeader('access-control-allow-credentials', 'true');

    }

    public function test_cors_never_echoes_an_unapproved_origin(): void
    {
        $this->call('OPTIONS', '/api/v1/auth/dummy-users', [], [], [], [
            'HTTP_ORIGIN' => 'https://unapproved.example.test',
            'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'GET',
        ])->assertNoContent()
            ->assertHeader('access-control-allow-origin', 'http://localhost:5173');
    }

    public function test_me_forbids_authenticated_users_without_a_configured_role(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->getJson('/api/v1/auth/me')
            ->assertForbidden()
            ->assertJsonPath('message', 'This action is unauthorized.');
    }

    public function test_branch_master_is_seeded_with_a_synthetic_development_branch(): void
    {
        $branch = Branch::query()->where('code', 'BRANCH-DEMO')->firstOrFail();

        $this->assertSame('Demo Branch', $branch->name);
        $this->assertTrue($branch->is_active);
        $this->assertCount(2, $branch->assignments()->get());
        $this->assertFalse(User::query()
            ->where('synthetic_key', 'synthetic-administrator')
            ->firstOrFail()
            ->hasActiveAssignment('branch', $branch->code));
    }

    public function test_dummy_login_is_rate_limited(): void
    {
        $this->withHeader('Origin', 'http://localhost:5173');

        for ($attempt = 0; $attempt < 10; $attempt++) {
            $this->postJson('/api/v1/auth/dummy-login', ['user_id' => 'unknown'])
                ->assertUnprocessable();
        }

        $this->postJson('/api/v1/auth/dummy-login', ['user_id' => 'unknown'])
            ->assertTooManyRequests()
            ->assertJsonPath('message', 'Too Many Requests.')
            ->assertJsonStructure(['message', 'errors']);
    }

    public function test_permissions_follow_role_boundaries_and_admin_has_no_customer_scope(): void
    {
        $aoKredit = Role::findByName('ao_kredit');
        $aoRemedial = Role::findByName('ao_remedial');
        $administrator = Role::findByName('administrator');

        $this->assertTrue($aoKredit->hasPermissionTo('rac.manage'));
        $this->assertTrue($aoKredit->hasPermissionTo('closing.verify'));
        $this->assertFalse($aoKredit->hasPermissionTo('commitments.manage.assigned'));

        $this->assertTrue($aoRemedial->hasPermissionTo('portfolio.view.assigned'));
        $this->assertTrue($aoRemedial->hasPermissionTo('commitments.manage.assigned'));
        $this->assertFalse($aoRemedial->hasPermissionTo('rac.manage'));

        $this->assertTrue($administrator->hasPermissionTo('access.manage'));
        $this->assertTrue($administrator->hasPermissionTo('audit.view'));
        $this->assertFalse($administrator->hasPermissionTo('prospects.view.assigned'));
        $this->assertFalse($administrator->hasPermissionTo('portfolio.view.assigned'));
    }

    public function test_role_and_permission_middleware_enforce_the_assigned_role(): void
    {
        Route::get('/api/v1/_test/rac', fn () => response()->json(['allowed' => true]))
            ->middleware(['auth:sanctum', 'permission:rac.manage']);
        Route::get('/api/v1/_test/kredit-only', fn () => response()->json(['allowed' => true]))
            ->middleware(['auth:sanctum', 'role:ao_kredit']);

        $aoKredit = User::query()->where('synthetic_key', 'synthetic-ao-kredit')->firstOrFail();
        $aoRemedial = User::query()->where('synthetic_key', 'synthetic-ao-remedial')->firstOrFail();

        $this->actingAs($aoKredit)->getJson('/api/v1/_test/rac')->assertOk();
        $this->actingAs($aoRemedial)->getJson('/api/v1/_test/rac')->assertForbidden();
        $this->actingAs($aoKredit)->getJson('/api/v1/_test/kredit-only')->assertOk();
        $this->actingAs($aoRemedial)->getJson('/api/v1/_test/kredit-only')->assertForbidden();
    }

    public function test_assignment_middleware_allows_only_users_with_a_current_matching_assignment(): void
    {
        Route::get('/api/v1/_test/portfolio/{accountId}', fn (string $accountId) => response()->json(['id' => $accountId]))
            ->middleware(['auth:sanctum', 'permission:portfolio.view.assigned', 'assignment:portfolio,accountId']);

        $owner = User::query()->where('synthetic_key', 'synthetic-ao-kredit')->firstOrFail();
        $otherUser = User::query()->where('synthetic_key', 'synthetic-ao-remedial')->firstOrFail();
        $assignment = $owner->assignments()->create([
            'assignment_type' => 'portfolio',
            'source' => 'synthetic',
            'external_id' => 'account-1001',
            'starts_at' => now()->subDay(),
        ]);

        $this->actingAs($owner)
            ->getJson('/api/v1/_test/portfolio/account-1001')
            ->assertOk()
            ->assertJsonPath('id', 'account-1001');

        $this->actingAs($otherUser)
            ->getJson('/api/v1/_test/portfolio/account-1001')
            ->assertForbidden();

        $assignment->update(['ends_at' => now()->subSecond()]);

        $this->actingAs($owner)
            ->getJson('/api/v1/_test/portfolio/account-1001')
            ->assertForbidden();
    }

    public function test_active_assignments_include_current_only_and_preserve_history(): void
    {
        $user = User::factory()->create();
        $now = now();

        $user->assignments()->create([
            'assignment_type' => 'portfolio',
            'source' => 'synthetic',
            'external_id' => 'portfolio-current',
            'starts_at' => $now->copy()->subDay(),
        ]);
        $user->assignments()->create([
            'assignment_type' => 'portfolio',
            'source' => 'synthetic',
            'external_id' => 'portfolio-expired',
            'starts_at' => $now->copy()->subDays(2),
            'ends_at' => $now->copy()->subSecond(),
        ]);
        $user->assignments()->create([
            'assignment_type' => 'portfolio',
            'source' => 'synthetic',
            'external_id' => 'portfolio-future',
            'starts_at' => $now->copy()->addDay(),
        ]);

        $this->assertSame(
            ['portfolio-current'],
            $user->activeAssignments($now)->pluck('external_id')->all(),
        );
        $this->assertCount(3, $user->assignments()->get());
    }
}
