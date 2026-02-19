import React from 'react';
import { nswTokens } from '../theme';

export interface NswProgressStepperProps {
  /** Current step (1-based) */
  current: number;
  /** Total number of steps */
  total: number;
  /** Optional label prefix (default: "Step") */
  label?: string;
}

/**
 * NSW DDS Progress Indicator — shows "Step X of Y" with a segmented bar.
 * Matches the NSW Digital Design System progress-indicator component.
 * @see https://digitalnsw.github.io/nsw-design-system/components/progress-indicator/
 */
export const NswProgressStepper: React.FC<NswProgressStepperProps> = ({
  current,
  total,
  label = 'Step',
}) => {
  const clampedCurrent = Math.max(1, Math.min(current, total));

  return (
    <div className="nsw-progress-stepper" role="progressbar" aria-valuenow={clampedCurrent} aria-valuemin={1} aria-valuemax={total} aria-label={`${label} ${clampedCurrent} of ${total}`}>
      <div style={{ fontSize: nswTokens.typography.size.sm, color: nswTokens.grey['02'], marginBottom: 8 }}>
        {label} {clampedCurrent} of {total}
      </div>
      <div style={{ display: 'flex', gap: 4 }}>
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            style={{
              height: 4,
              flex: 1,
              backgroundColor: i < clampedCurrent ? nswTokens.brand.accent : nswTokens.grey['04'],
              borderRadius: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default NswProgressStepper;
