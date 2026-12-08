# Blockers
Official RAC rules, external API contracts, monitoring cadence and retention pending. Mock-first development may proceed. No production deployment or real data until approved.

- The Auth API contract is approved by FE and BE as `contracts/auth-v1.yaml` v1.0.1; later feature endpoints still need their own reviewed contracts.
- V03 prospect contract review is open: confirm customer linking, required fields, phone normalization, duplicate policy, edit cutoff/product mutability, and configured savings/deposit catalog source before BE schema work.
- Local database port 3306 is MariaDB 10.11.16, not MySQL. The backend CI workflow targets MySQL 8.4; local migration evidence will be labeled as MariaDB compatibility testing.
