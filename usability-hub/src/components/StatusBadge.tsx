/**
 * Re-export StatusBadge from the internal component library.
 * This file provides a convenience mapping from status strings
 * (used in the usability hub data) to the library's StatusType.
 */
import { StatusBadge as LibStatusBadge } from '../../../src/components/StatusBadge';
import type { StatusType } from '../../../src/components/StatusBadge';

const statusMap: Record<string, StatusType> = {
  Imported: 'success',
  Exported: 'success',
  Pending: 'pending',
  Processing: 'warning',
  'Ready to export': 'info',
  'Bank DR': 'warning',
  Suspense: 'neutral',
  Error: 'error',
  Reconciled: 'success',
  Draft: 'pending',
  Completed: 'success',
  Duplicate: 'neutral',
  'Parse error': 'error',
  'Validation error': 'error',
  'Storage error': 'error',
  Missing: 'warning',
  IMPORTED: 'success',
  EXPORTED: 'success',
  MISSING: 'warning',
  ERROR: 'error',
  PENDING: 'pending',
  DUPLICATE: 'neutral',
  PROCESSING: 'warning',
  COMPLETED: 'success',
  PARSE_ERROR: 'error',
  VALIDATION_ERROR: 'error',
  STORAGE_ERROR: 'error',
};

export default function StatusBadge({ status }: { status: string }) {
  const type = statusMap[status] || 'neutral';
  return <LibStatusBadge type={type} compact>{status}</LibStatusBadge>;
}
