# Blockers
Official RAC rules, external API contracts, monitoring cadence and retention pending. Mock-first development may proceed. No production deployment or real data until approved.

- The Auth API contract is approved by FE and BE as `contracts/auth-v1.yaml` v1.0.2; later feature endpoints still need their own reviewed contracts.
- Clarify whether prospects may exist without a matched `customers` record before V03 database work.
- Local database port 3306 is MariaDB 10.11.16, not MySQL. Backend CI passed on MySQL 8.4 at commit `da88693` ([run](https://github.com/nadhifmaulana2508/visitin/actions/runs/48005805280)); keep local and CI migration evidence distinct.
