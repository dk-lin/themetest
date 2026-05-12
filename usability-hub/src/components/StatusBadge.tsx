/**
 * Re-export StatusBadge from the internal component library.
 * This file provides a convenience mapping from status strings
 * (used in the usability hub data) to the library's StatusType.
 */
import { StatusBadge as LibStatusBadge } from '../../../src/components/StatusBadge';
import type { StatusType } from '../../../src/components/StatusBadge';

const statusMap: Record<string, StatusType> = {
  Imported: 'neutral',
  Exported: 'success',
  Pending: 'neutral',
  Processing: 'neutral',
  'Clean': 'neutral',
  'Bank DR': 'neutral',
  Suspense: 'neutral',
  Error: 'error',
  Reconciled: 'neutral',
  Draft: 'neutral',
  Completed: 'neutral',
  Duplicate: 'neutral',
  'Parse error': 'error',
  'Validation error': 'error',
  'Storage error': 'error',
  Missing: 'neutral',
  'Bank Debit': 'neutral',
  'Export Error': 'error',
  Spare: 'neutral',
  'ERR-20': 'neutral',
  'ERR-30': 'neutral',
  'ERR-50': 'neutral',
  'ERR-10': 'neutral',
  'ERR-45': 'neutral',
  'ERR-3': 'neutral',
  'ERR-1': 'neutral',
  'ERR-2': 'neutral',
  IMPORTED: 'neutral',
  EXPORTED: 'success',
  MISSING: 'neutral',
  ERROR: 'error',
  PENDING: 'neutral',
  DUPLICATE: 'neutral',
  PROCESSING: 'neutral',
  COMPLETED: 'neutral',
  PARSE_ERROR: 'error',
  VALIDATION_ERROR: 'error',
  STORAGE_ERROR: 'error',
};

export default function StatusBadge({ status }: { status: string }) {
  const type = statusMap[status] || 'neutral';
  return <LibStatusBadge type={type} compact>{status}</LibStatusBadge>;
}
