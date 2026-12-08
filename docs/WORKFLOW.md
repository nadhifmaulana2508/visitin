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