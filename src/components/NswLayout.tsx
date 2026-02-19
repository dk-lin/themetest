import React from 'react';
import { Layout } from 'antd';
import type { SiderProps } from 'antd/es/layout';

const { Header, Footer, Content, Sider } = Layout;

type LayoutProps = React.ComponentProps<typeof Layout>;
type HeaderProps = React.ComponentProps<typeof Header>;
type FooterProps = React.ComponentProps<typeof Footer>;
type ContentProps = React.ComponentProps<typeof Content>;

export interface NswLayoutProps extends LayoutProps {
  'aria-label'?: string;
}

export interface NswHeaderProps extends HeaderProps {
  'aria-label'?: string;
}

export interface NswFooterProps extends FooterProps {
  'aria-label'?: string;
}

export interface NswContentProps extends ContentProps {
  'aria-label'?: string;
}

export interface NswSiderProps extends SiderProps {
  'aria-label'?: string;
}

export const NswLayout: React.FC<NswLayoutProps> & {
  Header: React.FC<NswHeaderProps>;
  Footer: React.FC<NswFooterProps>;
  Content: React.FC<NswContentProps>;
  Sider: React.FC<NswSiderProps>;
} = ({ 'aria-label': ariaLabel, ...props }) => {
  return <Layout aria-label={ariaLabel} {...props} />;
};

const NswHeader: React.FC<NswHeaderProps> = ({ 'aria-label': ariaLabel = 'Site header', ...props }) => {
  return <Header role="banner" aria-label={ariaLabel} {...props} />;
};

const NswFooter: React.FC<NswFooterProps> = ({ 'aria-label': ariaLabel = 'Site footer', ...props }) => {
  return <Footer role="contentinfo" aria-label={ariaLabel} {...props} />;
};

const NswContent: React.FC<NswContentProps> = ({ 'aria-label': ariaLabel = 'Main content', ...props }) => {
  return <Content role="main" aria-label={ariaLabel} {...props} />;
};

const NswSider: React.FC<NswSiderProps> = ({ 'aria-label': ariaLabel = 'Sidebar', ...props }) => {
  return <Sider role="complementary" aria-label={ariaLabel} {...props} />;
};

NswLayout.Header = NswHeader;
NswLayout.Footer = NswFooter;
NswLayout.Content = NswContent;
NswLayout.Sider = NswSider;
