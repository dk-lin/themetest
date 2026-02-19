import React from 'react';
import { Slider } from 'antd';
import type { SliderSingleProps, SliderRangeProps } from 'antd/es/slider';

export interface NswSliderProps extends Omit<SliderSingleProps, 'range'> {
  /** Accessible label for the slider */
  label: string;
  /** Help text displayed below the slider */
  helpText?: string;
  /** Whether this is a range slider */
  range?: false;
}

export interface NswRangeSliderProps extends Omit<SliderRangeProps, 'range'> {
  /** Accessible label for the slider */
  label: string;
  /** Help text displayed below the slider */
  helpText?: string;
  /** Whether this is a range slider */
  range: true;
}

/**
 * NSW DDS styled Slider component
 * Slider input for selecting values from a range
 */
export const NswSlider: React.FC<NswSliderProps | NswRangeSliderProps> = ({
  label,
  helpText,
  id,
  ...props
}) => {
  const inputId = id || `slider-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const helpId = helpText ? `${inputId}-help` : undefined;
  
  return (
    <div>
      <label 
        htmlFor={inputId}
        id={`${inputId}-label`}
        style={{ 
          display: 'block', 
          marginBottom: 4,
          fontWeight: 600,
        }}
      >
        {label}
      </label>
      <Slider
        aria-labelledby={`${inputId}-label`}
        aria-describedby={helpId}
        {...props}
      />
      {helpText && (
        <div id={helpId} style={{ fontSize: 12, color: '#495054', marginTop: 4 }}>
          {helpText}
        </div>
      )}
    </div>
  );
};
