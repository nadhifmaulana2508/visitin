<?php

return [
    'definitions' => [
        'ao_kredit' => [
            'label' => 'AO Kredit',
            'permissions' => [
                'prospects.view.own',
                'prospects.view.assigned',
                'prospects.create',
                'follow_ups.manage',
                'rac.manage',
                'pipeline.manage',
                'closing.verify',
                'portfolio.view.assigned',
                'visits.manage',
            ],
        ],
        'ao_remedial' => [
            'label' => 'AO Remedial',
            'permissions' => [
                'portfolio.view.assigned',
                'tasks.manage.assigned',
                'visits.manage.assigned',
                'commitments.manage.assigned',
            ],
        ],
        'administrator' => [
            'label' => 'Administrator',
            'permissions' => [
                'master_config.manage',
                'access.manage',
                'integrations.monitor',
                'audit.view',
            ],
        ],
    ],
];
