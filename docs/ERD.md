# Core ERD
```mermaid
erDiagram
 USERS ||--o{ PROSPECTS : owns
 CUSTOMERS ||--o{ PROSPECTS : references
 PROSPECTS ||--o{ PROSPECT_FOLLOW_UPS : contains
 CREDIT_PRODUCTS ||--o{ CREDIT_PROGRAMS : contains
 CREDIT_PRODUCTS ||--o{ RAC_VERSIONS : defines
 RAC_VERSIONS ||--o{ RAC_PRODUCT_RULES : contains
 PROSPECTS ||--o{ RAC_ASSESSMENTS : assessed
 RAC_ASSESSMENTS ||--o{ RAC_ASSESSMENT_DETAILS : contains
 PROSPECTS ||--o{ CREDIT_PIPELINES : converts
 CREDIT_PIPELINES ||--o| CREDIT_CLOSINGS : realizes
 USERS ||--o{ AO_PORTFOLIO_ASSIGNMENTS : receives
 LOAN_ACCOUNTS ||--o{ AO_PORTFOLIO_ASSIGNMENTS : assigned
 USERS ||--o{ DELEGATIONS : receives
 CUSTOMERS ||--o{ CUSTOMER_VISITS : visited
 CUSTOMER_VISITS ||--o{ PAYMENT_COMMITMENTS : records
```

## Conditional RAC revision (2026-12-08; supersedes conflicting earlier scope)
```mermaid
erDiagram
 CREDIT_PRODUCTS ||--o{ RAC_VERSIONS : defines
 RAC_VERSIONS ||--o{ RAC_TIERS : contains
 RAC_TIERS ||--o{ RAC_PRODUCT_RULES : configures
 RAC_PARAMETERS ||--o{ RAC_PRODUCT_RULES : references
 PROSPECTS ||--o{ RAC_ASSESSMENTS : assessed
 RAC_TIERS ||--o{ RAC_ASSESSMENTS : applied
 RAC_ASSESSMENTS ||--o{ RAC_ASSESSMENT_DETAILS : contains
 PROSPECTS ||--o{ CREDIT_PIPELINES : converts
```
