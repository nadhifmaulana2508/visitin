# API contract workflow
`auth-v1.yaml` v1.0.2 is approved by FE and BE for the dummy-auth contract. The backend implementation is ready for FE integration. Other endpoint groups remain unapproved until their feature contract is reviewed.

Use docs/API_CONTRACT.md as the initial endpoint inventory. Before each feature, FE and BE agree an OpenAPI schema, examples, authorization, validation and error responses. Store approved schemas in this directory. Mock fixtures must match the schema. No actual external endpoint is documented here. Auth endpoints are implemented in backend V02.
