import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { NswConfigProvider as ConfigProvider } from '../../src/components';
import enUS from 'antd/locale/en_US';
import App from './App';
import { AuthProvider } from './auth';
import { nswTheme } from './theme';
import './app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider locale={enUS} theme={nswTheme}>
      <HashRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </HashRouter>
    </ConfigProvider>
  </StrictMode>
);
