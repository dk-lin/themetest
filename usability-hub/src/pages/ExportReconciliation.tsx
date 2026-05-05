import { Typography, Table, Card } from 'antd';
import { nswTokens, pageHeader, splitBorder } from '../theme';

const { Text } = Typography;
const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

type RecRow = { key: string; revenueType: string; eps: number; recoups: number; isVoid?: boolean };

const payments: RecRow[] = [
  { key: '1', revenueType: 'Auctioneers & Agents Act', eps: 499.41, recoups: 499.41 },
  { key: '2', revenueType: 'Duties-Electronic Payments', eps: 42229.00, recoups: 42229.00 },
  { key: '3', revenueType: 'Electronic Duty Returns', eps: 11008.00, recoups: 11008.00 },
  { key: '4', revenueType: 'ESL - Council Contribution', eps: 91216.93, recoups: 91216.93 },
  { key: '5', revenueType: 'First Home Owner Grant Scheme', eps: 13329.00, recoups: 13329.00 },
  { key: '6', revenueType: 'Gaming - Hotels', eps: 289613.06, recoups: 289613.06 },
  { key: '7', revenueType: 'Insurance/Gen/Life', eps: 46026.03, recoups: 46026.03 },
  { key: '8', revenueType: 'Land Tax', eps: 24801782.49, recoups: 24801782.49 },
  { key: '9', revenueType: 'Legal Profession Act', eps: 6743.55, recoups: 6743.55 },
  { key: '10', revenueType: 'Parking Space Levy', eps: 6439.75, recoups: 6439.75 },
  { key: '11', revenueType: 'Pay-Roll Tax', eps: 7114187.36, recoups: 7114187.36 },
  { key: '12', revenueType: 'Point of Consumption Tax', eps: 188204.37, recoups: 188204.37 },
  { key: '13', revenueType: 'Property Tax', eps: 5575.64, recoups: 5575.64 },
  { key: '14', revenueType: 'Stamp Duty/Duties Act', eps: 26129637.93, recoups: 26129637.93 },
  { key: '15', revenueType: 'Transport Levy Booking', eps: 150.00, recoups: 150.00 },
  { key: '16', revenueType: 'Unclaimed Money Act', eps: 546.95, recoups: 546.95 },
];

const voids: RecRow[] = [
  { key: 'v1', revenueType: 'Land Tax', eps: 0, recoups: 13567.80, isVoid: true },
];

const paymentSubTotal = { eps: payments.reduce((s, r) => s + r.eps, 0), recoups: payments.reduce((s, r) => s + r.recoups, 0) };
const voidSubTotal = { eps: voids.reduce((s, r) => s + r.eps, 0), recoups: voids.reduce((s, r) => s + r.recoups, 0) };
const grandTotal = { eps: paymentSubTotal.eps + voidSubTotal.eps, recoups: paymentSubTotal.recoups + voidSubTotal.recoups };

function reconciled(eps: number, recoups: number): React.ReactNode {
  const diff = Math.round((eps - recoups) * 100) / 100;
  if (Math.abs(diff) < 0.01) return <Text style={{ color: nswTokens.status.success }}>Yes</Text>;
  const label = recoups > eps
    ? `No - EPS Short by ${fmtAud(Math.abs(diff))}`
    : `No - RECOUPS Short by ${fmtAud(Math.abs(diff))}`;
  return <Text style={{ color: nswTokens.status.error, fontSize: 13 }}>{label}</Text>;
}

const columns = [
  { title: 'Revenue Type', dataIndex: 'revenueType' },
  { title: 'EPS', dataIndex: 'eps', align: 'right' as const, width: 180, render: (v: number) => fmtAud(v) },
  { title: 'Recoups', dataIndex: 'recoups', align: 'right' as const, width: 180, render: (v: number) => fmtAud(v) },
  { title: 'Reconciled', width: 250, render: (_: any, r: RecRow) => reconciled(r.eps, r.recoups) },
];

export default function ExportReconciliation() {
  return (
    <>
      <div style={pageHeader}>
        <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Payment integrator / Reconciliation / </Text>
        <Text style={{ fontSize: nswTokens.typography.size.sm }}>Export reconciliation</Text>
        <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: nswTokens.typography.size.xl }}>Export reconciliation</Text></div>
      </div>
      <div style={{ padding: 24 }}>
        <Card style={{ borderRadius: 4 }}>
          {/* Payments */}
          <Table dataSource={payments} columns={columns} rowKey="key" pagination={false} size="small" bordered
            summary={() => (
              <Table.Summary fixed>
                <Table.Summary.Row style={{ background: nswTokens.grey.offWhite }}>
                  <Table.Summary.Cell index={0} align="right"><Text strong>Sub Total</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="right"><Text strong>{fmtAud(paymentSubTotal.eps)}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={2} align="right"><Text strong>{fmtAud(paymentSubTotal.recoups)}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={3} />
                </Table.Summary.Row>
              </Table.Summary>
            )}
          />

          {/* Voids section */}
          <div style={{ background: nswTokens.grey.offWhite, padding: `${nswTokens.spacing.sm}px ${nswTokens.spacing.md}px`, marginTop: 0, borderLeft: splitBorder, borderRight: splitBorder }}>
            <Text strong>Voids</Text>
          </div>
          <Table dataSource={voids} columns={columns} rowKey="key" pagination={false} size="small" bordered showHeader={false}
            summary={() => (
              <Table.Summary fixed>
                <Table.Summary.Row style={{ background: nswTokens.grey.offWhite }}>
                  <Table.Summary.Cell index={0} align="right"><Text strong>Sub Total</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="right"><Text strong>{fmtAud(voidSubTotal.eps)}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={2} align="right"><Text strong>{fmtAud(voidSubTotal.recoups)}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={3} />
                </Table.Summary.Row>
                <Table.Summary.Row style={{ background: nswTokens.grey['04'] }}>
                  <Table.Summary.Cell index={0} align="right"><Text strong>Total</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="right"><Text strong>{fmtAud(grandTotal.eps)}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={2} align="right"><Text strong>{fmtAud(grandTotal.recoups)}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={3}>{reconciled(grandTotal.eps, grandTotal.recoups)}</Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            )}
          />
        </Card>
      </div>
    </>
  );
}
