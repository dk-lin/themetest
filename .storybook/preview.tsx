import type { Preview } from '@storybook/react-vite';
import React from 'react';
import { ConfigProvider } from 'antd';
import { nswTheme } from '../src/theme';

const withNswTheme = (Story: React.ComponentType) => (
  <ConfigProvider theme={nswTheme}>
    <Story />
  </ConfigProvider>
);

const preview: Preview = {
  decorators: [withNswTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#FFFFFF' },
        { name: 'off-white', value: '#F2F2F2' },
        { name: 'brand-dark', value: '#002664' },
      ],
    },
  },
};

export default preview;
