# API contract workflow
Auth v1.0.1 is reported approved by FE and BE and the backend implementation is ready for FE integration. The FE V02 worktree still has an older Auth v1.0.0 file while BE has a v1.0.2 revision marked `review`; see `tasks/HANDOFF.md` before V02 integration. `prospects-v1.yaml` v1.0.0 is a proposed FE V03 contract and is not approved yet.

Use docs/API_CONTRACT.md as the initial endpoint inventory. Before each feature, FE and BE agree an OpenAPI schema, examples, authorization, validation and error responses. Store approved schemas in this directory. Mock fixtures must match the agreed schema. No actual external endpoint is documented here. Auth endpoints are implemented in backend V02.
