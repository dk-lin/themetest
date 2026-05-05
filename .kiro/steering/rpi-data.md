---
inclusion: auto
---

# RPI Data Rules

## Transaction Table Column Behaviour

These rules apply to both the Transaction Report (`/reports/transactions`) and Search Results table.

| Column | Sortable | Filterable | Notes |
|--------|----------|------------|-------|
| Channel | No | Yes | Filter by payment method |
| Transaction ID | No | No | Clickable link to detail |
| Trace / Bank Ref | No | No | |
| Date | Yes | No | Default sort descending |
| Client | No | No | Clickable link to client history |
| Remitter | No | No | Clickable link to remitter history |
| Revenue Type | No | Yes | Filter by revenue type |
| Period | No | Yes | Filter by period |
| Status | No | Yes | Filter by status |
| Amount | Yes | No | Right-aligned, fixed right |

### Implementation notes:
- Sortable columns use `sorter: true` (ProTable) or explicit sorter function
- Filterable columns use `filters` array + `onFilter` function
- Columns that are neither sortable nor filterable should not have `sorter` or `filters` props
- Date defaults to descending sort order (`defaultSortOrder: 'descend'`)
