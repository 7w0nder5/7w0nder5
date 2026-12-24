# Tool permission audit

**observed_violation**

Policy scope <code>support-triage-demo</code>

| Input spans | Distinct tool spans | Attributed | Unattributed | Required attributed |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 2 | 2 | 0 | 1 |

## Observed without approval (1)

| Server | Tool | Spans |
| --- | --- | ---: |
| <code>tickets</code> | <code>read</code> | 1 |

## Observed outside the catalog (0)

No entries.

## Exposed without an observed call (1)

| Server | Tool |
| --- | --- |
| <code>documents</code> | <code>search</code> |

## Exposed without approval (2)

| Server | Tool |
| --- | --- |
| <code>documents</code> | <code>search</code> |
| <code>tickets</code> | <code>read</code> |

## Approved outside the catalog (0)

No entries.

## All attributed calls (2)

| Server | Tool | Spans |
| --- | --- | ---: |
| <code>documents</code> | <code>read</code> | 1 |
| <code>tickets</code> | <code>read</code> | 1 |

The lists overlap. Unobserved tools require review before changing permissions.
