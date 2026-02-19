import React from 'react';
import { Upload as AntUpload, UploadProps as AntUploadProps, Button } from 'antd';
import { UploadOutlined, InboxOutlined } from '@ant-design/icons';

const { Dragger } = AntUpload;

export interface NswUploadProps extends AntUploadProps {
  label: string;
  helperText?: string;
  error?: string;
}

export interface NswDraggerProps extends AntUploadProps {
  label: string;
  description?: string;
  helperText?: string;
  error?: string;
}

export const NswUpload: React.FC<NswUploadProps> = ({ label, helperText, error, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ marginBottom: 8, fontWeight: 500 }}>{label}</div>
    <AntUpload {...props}>
      <Button icon={<UploadOutlined />}>Click to Upload</Button>
    </AntUpload>
    {helperText && !error && <div style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>{helperText}</div>}
    {error && <div role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>{error}</div>}
  </div>
);

export const NswDragger: React.FC<NswDraggerProps> = ({ label, description, helperText, error, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ marginBottom: 8, fontWeight: 500 }}>{label}</div>
    <Dragger {...props}>
      <p className="ant-upload-drag-icon"><InboxOutlined /></p>
      <p className="ant-upload-text">Click or drag file to this area</p>
      {description && <p className="ant-upload-hint">{description}</p>}
    </Dragger>
    {helperText && !error && <div style={{ marginTop: 8, fontSize: 14, color: '#495054' }}>{helperText}</div>}
    {error && <div role="alert" style={{ marginTop: 8, fontSize: 14, color: '#B81237' }}>{error}</div>}
  </div>
);

export default NswUpload;
