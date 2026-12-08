<?php

return [
    'enabled_environments' => ['local', 'testing'],
    'users' => [
        'synthetic-ao-kredit' => [
            'name' => 'Demo AO Kredit',
            'email' => 'ao-kredit@example.test',
            'role' => 'ao_kredit',
            'branch_code' => 'BRANCH-DEMO',
        ],
        'synthetic-ao-remedial' => [
            'name' => 'Demo AO Remedial',
            'email' => 'ao-remedial@example.test',
            'role' => 'ao_remedial',
            'branch_code' => 'BRANCH-DEMO',
        ],
        'synthetic-administrator' => [
            'name' => 'Demo Administrator',
            'email' => 'administrator@example.test',
            'role' => 'administrator',
        ],
    ],
];
