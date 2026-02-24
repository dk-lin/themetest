import React from 'react';
import { Slider } from 'antd';
import type { SliderSingleProps, SliderRangeProps } from 'antd/es/slider';
import { nswTokens } from '../theme';

export interface NswSliderProps extends Omit<SliderSingleProps, 'range'> {
  label: string;
  helpText?: string;
  range?: false;
}

export interface NswRangeSliderProps extends Omit<SliderRangeProps, 'range'> {
  label: string;
  helpText?: string;
  range: true;
}

export const NswSlider: React.FC<NswSliderProps | NswRangeSliderProps> = ({
  label,
  helpText,
  id,
  ...props
}) => {
  const inputId = id || `slider-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const labelId = `${inputId}-label`;
  const helpId = helpText ? `${inputId}-help` : undefined;

  return (
    <div>
      <label
        htmlFor={inputId}
        id={labelId}
        style={{ display: 'block', marginBottom: nswTokens.spacing.xs, fontWeight: nswTokens.typography.weight.medium }}
      >
        {label}
      </label>
      <Slider
        aria-labelledby={labelId}
        aria-describedby={helpId}
        {...props}
      />
      {helpText && (
        <div id={helpId} style={{ fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'], marginTop: nswTokens.spacing.xs }}>
          {helpText}
        </div>
      )}
    </div>
  );
};
