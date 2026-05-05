import { useState } from 'react';
import { Typography, Card, Radio, Divider, Button, message, Space } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { nswTokens, pageHeader } from '../theme';

const { Text } = Typography;

const scenarios = [
  { key: 'happy', label: 'Happy path', description: 'All files imported, no errors. Export has not run. 157 carried-over errors from previous day.' },
  { key: 'file-error', label: 'File error (BPAY)', description: 'Same as happy path, but BPAY Invoices file has a processing error. Alert shown on Status page.' },
  { key: 'file-missing', label: 'File missing (BPAY)', description: 'Same as happy path, but BPAY Invoices file was not received. Shows NOT RECEIVED status.' },
  { key: 'late-file', label: 'Late file (BPAY)', description: 'BPAY Invoices file arrived late. Shows New badge next to the file type.' },
  { key: 'late-files', label: 'Late files (Service NSW)', description: 'Multiple Service NSW files received for different dates. Shows as expandable group with New badge.' },
  { key: 'exported', label: 'All exported (with errors)', description: 'All files exported. 200 export errors worth $254,444.35. Carried-over errors cleared.' },
];

export default function TestAdmin() {
  const [active, setActive] = useState(() => sessionStorage.getItem('pi_scenario') || 'happy');

  const setScenario = (key: string) => {
    setActive(key);
    sessionStorage.setItem('pi_scenario', key);
    window.dispatchEvent(new Event('pi_scenario_change'));
    message.success(`Scenario: ${scenarios.find(s => s.key === key)?.label}`);
  };

  const reset = () => {
    sessionStorage.removeItem('pi_scenario');
    setActive('happy');
    window.dispatchEvent(new Event('pi_scenario_change'));
    message.success('Reset to happy path');
  };

  return (
    <>
      <div style={pageHeader}>
        <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Payment integrator / System / </Text>
        <Text style={{ fontSize: nswTokens.typography.size.sm }}>Test</Text>
        <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: nswTokens.typography.size.xl }}>Test controls</Text></div>
      </div>
      <div style={{ padding: 24 }}>
        <Card style={{ borderRadius: 4, maxWidth: 600 }}
          title={<Text strong style={{ fontSize: nswTokens.typography.size.sm }}>Status page scenario</Text>}
          variant="borderless"
          styles={{ header: { borderBottom: 'none', paddingBottom: 0 } }}
        >
          <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
            Select a scenario to control the Status page state. Changes take effect immediately.
          </Text>

          <Radio.Group value={active} onChange={(e) => setScenario(e.target.value)} style={{ width: '100%' }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              {scenarios.map(s => (
                <Radio key={s.key} value={s.key} style={{ padding: '8px 0', width: '100%' }}>
                  <div>
                    <Text strong>{s.label}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: 12 }}>{s.description}</Text>
                  </div>
                </Radio>
              ))}
            </Space>
          </Radio.Group>

          <Divider />
          <Button icon={<ReloadOutlined />} onClick={reset}>Reset to default</Button>
        </Card>
      </div>
    </>
  );
}
