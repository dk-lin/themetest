import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { nswTokens } from '../theme';

const meta: Meta = {
  title: 'Foundation/Design Tokens',
  parameters: { layout: 'padded', controls: { disable: true }, actions: { disable: true } },
};
export default meta;

const Swatch: React.FC<{ color: string; label: string; token: string }> = ({ color, label, token }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
    <div style={{ width: 48, height: 48, borderRadius: 4, background: color, border: '1px solid #CDD3D6', flexShrink: 0 }} />
    <div>
      <div style={{ fontWeight: 600, fontSize: 13 }}>{label}</div>
      <code style={{ fontSize: 11, color: '#495054' }}>{token}</code>
      <div style={{ fontSize: 11, color: '#888' }}>{color}</div>
    </div>
  </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ marginBottom: 40 }}>
    <h2 style={{ fontSize: 20, fontWeight: 700, color: nswTokens.brand.dark, borderBottom: `2px solid ${nswTokens.brand.supplementary}`, paddingBottom: 8, marginBottom: 16 }}>{title}</h2>
    {children}
  </div>
);

const TokenRow: React.FC<{ label: string; token: string; value: string | number; preview?: React.ReactNode }> = ({ label, token, value, preview }) => (
  <div style={{ display: 'flex', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #EBEBEB', gap: 16 }}>
    <div style={{ width: 160, fontWeight: 600, fontSize: 13 }}>{label}</div>
    <code style={{ width: 240, fontSize: 11, color: '#495054' }}>{token}</code>
    <div style={{ width: 120, fontSize: 12, color: '#888' }}>{String(value)}</div>
    {preview && <div style={{ flex: 1 }}>{preview}</div>}
  </div>
);

// ── Brand Colors ──
export const BrandColors: StoryObj = {
  render: () => (
    <Section title="Brand Colors">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        <Swatch color={nswTokens.brand.dark} label="Dark" token="brand.dark" />
        <Swatch color={nswTokens.brand.light} label="Light" token="brand.light" />
        <Swatch color={nswTokens.brand.supplementary} label="Supplementary" token="brand.supplementary" />
        <Swatch color={nswTokens.brand.accent} label="Accent" token="brand.accent" />
      </div>
    </Section>
  ),
};

// ── Grey Scale ──
export const GreyScale: StoryObj = {
  render: () => (
    <Section title="Grey Scale">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {Object.entries(nswTokens.grey).map(([key, value]) => (
          <Swatch key={key} color={value} label={key} token={`grey.${key}`} />
        ))}
      </div>
    </Section>
  ),
};

// ── Status Colors ──
export const StatusColors: StoryObj = {
  render: () => (
    <Section title="Status Colors">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {Object.entries(nswTokens.status).map(([key, value]) => (
          <Swatch key={key} color={value} label={key} token={`status.${key}`} />
        ))}
      </div>
    </Section>
  ),
};

// ── Spacing ──
export const Spacing: StoryObj = {
  render: () => (
    <Section title="Spacing (4px base grid)">
      {Object.entries(nswTokens.spacing).map(([key, value]) => (
        <TokenRow
          key={key}
          label={key}
          token={`spacing.${key}`}
          value={`${value}px`}
          preview={<div style={{ width: value, height: 16, background: nswTokens.brand.supplementary, borderRadius: 2 }} />}
        />
      ))}
    </Section>
  ),
};

// ── Typography ──
export const Typography: StoryObj = {
  render: () => (
    <Section title="Typography">
      <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: nswTokens.grey['02'] }}>Font Sizes</h3>
      {Object.entries(nswTokens.typography.size).map(([key, value]) => (
        <TokenRow
          key={key}
          label={key}
          token={`typography.size.${key}`}
          value={`${value}px`}
          preview={<span style={{ fontSize: value, fontFamily: nswTokens.typography.fontFamily }}>The quick brown fox</span>}
        />
      ))}
      <h3 style={{ fontSize: 14, fontWeight: 600, margin: '24px 0 12px', color: nswTokens.grey['02'] }}>Font Weights</h3>
      {Object.entries(nswTokens.typography.weight).map(([key, value]) => (
        <TokenRow
          key={key}
          label={key}
          token={`typography.weight.${key}`}
          value={value}
          preview={<span style={{ fontWeight: value, fontSize: 16, fontFamily: nswTokens.typography.fontFamily }}>Public Sans {key}</span>}
        />
      ))}
      <h3 style={{ fontSize: 14, fontWeight: 600, margin: '24px 0 12px', color: nswTokens.grey['02'] }}>Line Heights</h3>
      {Object.entries(nswTokens.typography.lineHeight).map(([key, value]) => (
        <TokenRow key={key} label={key} token={`typography.lineHeight.${key}`} value={value} />
      ))}
    </Section>
  ),
};

// ── Elevation ──
export const Elevation: StoryObj = {
  render: () => (
    <Section title="Elevation / Shadows">
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {Object.entries(nswTokens.elevation).map(([key, value]) => (
          <div key={key} style={{ width: 140, height: 80, background: '#fff', borderRadius: 8, boxShadow: value, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{key}</div>
            <code style={{ fontSize: 10, color: '#888' }}>elevation.{key}</code>
          </div>
        ))}
      </div>
    </Section>
  ),
};

// ── Borders ──
export const Borders: StoryObj = {
  render: () => (
    <Section title="Borders">
      {Object.entries(nswTokens.borders).map(([key, value]) => (
        <TokenRow key={key} label={key} token={`borders.${key}`} value={typeof value === 'number' ? `${value}px` : value} />
      ))}
    </Section>
  ),
};

// ── Breakpoints ──
export const Breakpoints: StoryObj = {
  render: () => (
    <Section title="Breakpoints">
      {Object.entries(nswTokens.breakpoints).map(([key, value]) => (
        <TokenRow
          key={key}
          label={key}
          token={`breakpoints.${key}`}
          value={`${value}px`}
          preview={<div style={{ width: `${(value / 1200) * 100}%`, maxWidth: '100%', height: 12, background: nswTokens.brand.light, border: `1px solid ${nswTokens.brand.supplementary}`, borderRadius: 2 }} />}
        />
      ))}
    </Section>
  ),
};

// ── Transitions ──
export const Transitions: StoryObj = {
  render: () => (
    <Section title="Transitions">
      {Object.entries(nswTokens.transition).map(([key, value]) => (
        <TokenRow key={key} label={key} token={`transition.${key}`} value={value} />
      ))}
    </Section>
  ),
};

// ── Layout ──
export const LayoutTokens: StoryObj = {
  render: () => (
    <Section title="Layout">
      {Object.entries(nswTokens.layout).map(([key, value]) => (
        <TokenRow key={key} label={key} token={`layout.${key}`} value={typeof value === 'number' ? `${value}px` : value} />
      ))}
    </Section>
  ),
};

// ── All Tokens Overview ──
export const AllTokens: StoryObj = {
  render: () => (
    <div style={{ fontFamily: nswTokens.typography.fontFamily }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: nswTokens.brand.dark, margin: 0 }}>NSW DDS Design Tokens</h1>
        <p style={{ color: nswTokens.grey['02'], fontSize: 14, marginTop: 8 }}>
          Single source of truth for all design values. Import from <code>theme/nswTokens</code>.
        </p>
      </div>
      {BrandColors.render?.({} as any, {} as any)}
      {GreyScale.render?.({} as any, {} as any)}
      {StatusColors.render?.({} as any, {} as any)}
      {Spacing.render?.({} as any, {} as any)}
      {Typography.render?.({} as any, {} as any)}
      {Elevation.render?.({} as any, {} as any)}
      {Borders.render?.({} as any, {} as any)}
      {Breakpoints.render?.({} as any, {} as any)}
      {Transitions.render?.({} as any, {} as any)}
      {LayoutTokens.render?.({} as any, {} as any)}
    </div>
  ),
};
