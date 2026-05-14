import React from 'react';
import { Input as AntInput, InputProps as AntInputProps } from 'antd';
import type { PasswordProps, TextAreaProps, SearchProps } from 'antd/es/input';

export interface NswInputProps extends AntInputProps {}

/**
 * NSW DDS Input wrapper.
 * Re-exports Ant Input with all sub-components (Password, TextArea, Search).
 */
export const NswInput: React.FC<NswInputProps> & {
  Password: React.FC<PasswordProps>;
  TextArea: React.FC<TextAreaProps>;
  Search: React.FC<SearchProps>;
} = Object.assign(
  (props: NswInputProps) => <AntInput {...props} />,
  {
    Password: AntInput.Password,
    TextArea: AntInput.TextArea,
    Search: AntInput.Search,
  }
);

export default NswInput;
