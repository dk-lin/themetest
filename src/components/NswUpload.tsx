import React from 'react';
import { Upload as AntUpload, UploadProps as AntUploadProps, Button } from 'antd';
import { UploadOutlined, InboxOutlined } from '@ant-design/icons';
import { nswTokens } from '../theme';

const { Dragger } = AntUpload;

export interface NswUploadProps extends AntUploadProps {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export interface NswDraggerProps extends AntUploadProps {
  label: string;
  description?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export const NswUpload: React.FC<NswUploadProps> = ({ label, helperText, error, required, id, ...props }) => {
  const uploadId = id || `upload-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${uploadId}-helper` : undefined;
  const errorId = error ? `${uploadId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label htmlFor={uploadId} style={{ display: 'block', marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <AntUpload id={uploadId} aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined} {...props}>
        <Button icon={<UploadOutlined />}>Click to Upload</Button>
      </AntUpload>
      {helperText && !error && <div id={helperId} style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>{helperText}</div>}
      {error && <div id={errorId} role="alert" style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>{error}</div>}
    </div>
  );
};

export const NswDragger: React.FC<NswDraggerProps> = ({ label, description, helperText, error, required, id, ...props }) => {
  const uploadId = id || `dragger-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${uploadId}-helper` : undefined;
  const errorId = error ? `${uploadId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label htmlFor={uploadId} style={{ display: 'block', marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <Dragger id={uploadId} aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined} {...props}>
        <p className="ant-upload-drag-icon"><InboxOutlined /></p>
        <p className="ant-upload-text">Click or drag file to this area</p>
        {description && <p className="ant-upload-hint">{description}</p>}
      </Dragger>
      {helperText && !error && <div id={helperId} style={{ marginTop: nswTokens.spacing.sm, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>{helperText}</div>}
      {error && <div id={errorId} role="alert" style={{ marginTop: nswTokens.spacing.sm, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>{error}</div>}
    </div>
  );
};

export default NswUpload;
