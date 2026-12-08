<?php

namespace Tests\Feature;

use Tests\TestCase;

class ApiFoundationTest extends TestCase
{
    public function test_versioned_api_unknown_routes_return_json_errors(): void
    {
        $this->getJson('/api/v1/not-yet-implemented')
            ->assertNotFound()
            ->assertJsonStructure(['message']);
    }
}
