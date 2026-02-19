import React from 'react';
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';

export interface NswTreeSelectProps extends TreeSelectProps {
  /** Accessible label for the tree select */
  label: string;
  /** Help text displayed below the input */
  helpText?: string;
  /** Error message to display */
  error?: string;
}

/**
 * NSW DDS styled TreeSelect component
 * Dropdown with hierarchical tree selection
 */
export const NswTreeSelect: React.FC<NswTreeSelectProps> = ({
  label,
  helpText,
  error,
  id,
  status,
  ...props
}) => {
  const inputId = id || `tree-select-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const helpId = helpText ? `${inputId}-help` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  
  return (
    <div>
      <label 
        htmlFor={inputId}
        style={{ 
          display: 'block', 
          marginBottom: 4,
          fontWeight: 600,
        }}
      >
        {label}
      </label>
      <TreeSelect
        id={inputId}
        status={error ? 'error' : status}
        aria-describedby={[helpId, errorId].filter(Boolean).join(' ') || undefined}
        style={{ width: '100%' }}
        {...props}
      />
      {helpText && !error && (
        <div id={helpId} style={{ fontSize: 12, color: '#495054', marginTop: 4 }}>
          {helpText}
        </div>
      )}
      {error && (
        <div id={errorId} style={{ fontSize: 12, color: '#B81237', marginTop: 4 }} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};
