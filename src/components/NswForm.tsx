import React from 'react';
import { Form } from 'antd';
import type { FormProps, FormItemProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswFormProps extends FormProps {}

export interface NswFormItemProps extends Omit<FormItemProps, 'help' | 'validateStatus'> {
  helperText?: string;
}

const NswFormInner = ({ children, ...props }: NswFormProps) => (
  <Form
    layout="vertical"
    requiredMark={(label, { required }) => (
      <>
        {label}
        {required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </>
    )}
    {...props}
  >
    {children as React.ReactNode}
  </Form>
);

const NswFormItemInner = ({ helperText, children, ...props }: NswFormItemProps) => (
  <Form.Item {...props} help={undefined} validateStatus={undefined}>
    <FormFieldBridge helperText={helperText}>{children as React.ReactNode}</FormFieldBridge>
  </Form.Item>
);

const FormFieldBridge = ({
  helperText,
  children,
  ...controlProps
}: { helperText?: string; children?: React.ReactNode } & Record<string, any>) => {
  const form = Form.useFormInstance();
  const fieldId = controlProps.id as string | undefined;
  const namePath = fieldId?.split('_').slice(1) ?? [];
  const errors = form?.getFieldError(namePath) ?? [];
  const error = errors[0] as string | undefined;

  if (React.isValidElement(children)) {
    // Only pass helperText/error to components that accept them (Nsw* wrappers).
    // Native elements and antd components don't recognise these props.
    const childType = (children as React.ReactElement<any>).type;
    const isNswComponent = typeof childType === 'function' && (childType as any).displayName?.startsWith('Nsw');
    const extraProps: Record<string, any> = { ...controlProps };
    if (isNswComponent || (typeof childType === 'function' && childType.name?.startsWith('Nsw'))) {
      extraProps.error = error || undefined;
      extraProps.helperText = error ? undefined : helperText;
    }
    return React.cloneElement(children as React.ReactElement<any>, extraProps);
  }

  return <>{children}</>;
};

export const NswForm = Object.assign(NswFormInner, {
  Item: NswFormItemInner,
  useForm: Form.useForm,
  useWatch: Form.useWatch,
  List: Form.List,
  Provider: Form.Provider,
});
