# Permissions

| Role | Permissions | Data scope |
|---|---|---|
| AO Kredit | `prospects.view.own`, `prospects.view.assigned`, `prospects.create`, `follow_ups.manage`, `rac.manage`, `pipeline.manage`, `closing.verify`, `portfolio.view.assigned`, `visits.manage` | Own or assigned prospects and assigned portfolio |
| AO Remedial | `portfolio.view.assigned`, `tasks.manage.assigned`, `visits.manage.assigned`, `commitments.manage.assigned` | Assigned portfolio and tasks |
| Administrator | `master_config.manage`, `access.manage`, `integrations.monitor`, `audit.view` | Configuration and access operations only; no automatic customer-data access |

These permission names are seeded into RBAC in backend V02. Role menus are presentation only; feature endpoints must enforce permission checks and scope queries server-side. User assignment history is retained; query current assignments through the active-at-time scope.
