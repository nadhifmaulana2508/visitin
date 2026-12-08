# Workflows
```mermaid
flowchart LR
 A[Prospek] --> B[Follow Up]
 B --> C[RAC]
 C -->|PASS| D[Pipeline]
 D -->|Verified realization| E[Closing]
 B -->|Not yet| B
 B -->|Not interested| F[Closed]
 C -->|Review or fail| G[Hold]
```
Funding: prospect → repeated follow up → verified account opening or closed. Delegation: external assignment → received → in progress → result → completed. Portfolio: assigned account → contact/visit → result → history. Remedial: visit → commitment → reminder → verified payment outcome. Post-realization: scheduled contact → contacted/not contacted → history. Notifications and reminders derive from due tasks. External status rejection/cancellation requires evidence and audit. No credit approval in Visitin.

## Conditional RAC revision (2026-12-08; supersedes conflicting earlier scope)
```mermaid
flowchart TD
 A[Prospect] --> B[Follow up at least once]
 B --> C[Select product and amount]
 C --> D{Backend RAC eligibility}
 D -->|Not required| P[Pipeline]
 D -->|Required| T[Resolve configured tier and form]
 T --> R{Assessment meets policy}
 R -->|Yes| P
 R -->|No or configuration missing| H[Hold for review]
 P --> E[Verified closing]
```
