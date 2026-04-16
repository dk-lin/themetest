import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AppShell from './layout/AppShell';
import StatusSummary from './pages/StatusSummary';
import TransactionList from './pages/TransactionList';
import ErrorResolution from './pages/ErrorResolution';
import FileManagement from './pages/FileManagement';
import ImportReconciliation from './pages/ImportReconciliation';
import ExportReconciliation from './pages/ExportReconciliation';
import TestAdmin from './pages/TestAdmin';
import DataFields from './pages/DataFields';
import Search from './pages/Search';
import PaymentChannels from './pages/PaymentChannels';
import Reversals from './pages/Reversals';
import OperationsShell from './pages/OperationsShell';
import { useAuth } from './auth';

export default function App() {
  const { isAuthenticated } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={isAuthenticated ? <AppShell /> : <Navigate to="/login" replace />}>
        <Route index element={<Navigate to="/status" replace />} />
        <Route path="status" element={<StatusSummary />} />
        <Route path="status/alert" element={<StatusSummary defaultAlert />} />
        <Route path="reports/transactions" element={<TransactionList />} />
        <Route path="search" element={<Search />} />
        <Route path="reports/payment-channels" element={<PaymentChannels />} />
        <Route path="reports/reversals" element={<Reversals />} />
        <Route path="operations/error-resolution" element={<ErrorResolution />} />
        <Route path="operations/error-resolution/split" element={<ErrorResolution defaultState="split" />} />
        <Route path="operations/error-resolution/remitter" element={<ErrorResolution defaultState="remitter" />} />
        <Route path="operations/file-management" element={<FileManagement />} />
        <Route path="operations/file-management/split" element={<FileManagement defaultState="split" />} />
        <Route path="operations/file-management/error" element={<FileManagement defaultState="error" />} />
        <Route path="operations/file-management/upload" element={<FileManagement defaultState="upload" />} />
        <Route path="operations/*" element={<OperationsShell />} />
        <Route path="reconciliation/import" element={<ImportReconciliation />} />
        <Route path="reconciliation/import/history" element={<ImportReconciliation defaultState="history" />} />
        <Route path="reconciliation/export" element={<ExportReconciliation />} />
        <Route path="system/test" element={<TestAdmin />} />
        <Route path="system/data-fields" element={<DataFields />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
