import React from 'react';
import { Routes, Route } from 'react-router-dom';
import FlowPage from '../../components/Flow/FlowPage';
import Flow from '../../components/Flow';
import DocumentPage from '../../components/Documents/DocumentPage';
import DocumentLoadPage from '../../components/Documents/DocumentLoadPage';
import DocumentLoadLibreDTEPage from '../../components/Documents/DocumentLoadLibreDTEPage';
import CompanyListCards from '../../components/Company/CompanyListCards';
import CompanyDetail from '../../components/Company/CompanyDetail';
import AccountsPage from '../../components/Company/AccountsPage';
import ContactsPage from '../../components/Company/ContactsPage';
import ConfigPage from '../../components/Company/ConfigPage';
import { useSession } from '../../contexts/SessionContext';
import FlowOperationPage from '../../components/Flow/FlowAccountsList';
import DocumentLoadManualPage from '../../components/Documents/DocumentLoadManualPage';
import MovementAutomaticLoadPage from '../../components/Reconciliate/MovementAutomaticLoadPage';
import MovementReconciliationPage from '../../components/Reconciliate/MovementReconciliationPage';
import MovementManualLoadPage from '../../components/Reconciliate/MovementManualLoadPage';
import NcPage from '../../components/Documents/NC/NcPage';
import FlowAccountCard from '../../components/Flow/FlowAccountCard';
import ReconciliationDocumentsPage from '../../components/Documents/Accounting/ReconciliationDocumentsPage'
import ConsolidateViewer from '../../components/Viewer/ConsolidateViewer';
import AccountBalanceReportPage from '../../components/Reports/AccountBalanceReportPage';
import MainDashboard from '../../components/Dashboards/MainDashboard';
import AccountReceivableLetterPage from '../../components/Reports/AccountReceivableLetter';

interface AppContentProps {
  colorBgContainer: string;
  borderRadiusLG: number;
}

const AppContent: React.FC<AppContentProps> = () => {
  const { session } = useSession();
  const companyId = session.defaultCompany?.id || 0;

  return (
    <div style={{ minHeight: '100%', padding: 0 }}>
      <Routes>
        <Route path='/' element={<MainDashboard />} />
        <Route path='/setup' element={<CompanyListCards />} />
        <Route path="/company-setup/:id" element={<CompanyDetail />} />
        <Route path='/accounts' element={<AccountsPage />} />
        <Route path='/contacts' element={<ContactsPage />} />
        <Route path='/config' element={<ConfigPage />} />
        <Route path='/visualizer' element={<Flow companyId={companyId} />} />
        <Route path='/flowAccount' element={<FlowPage companyId={companyId} />} />
        <Route path='/consolidateViewer' element={<ConsolidateViewer companyId={companyId} />} />
        <Route path='/document' element={<DocumentPage companyId={companyId} />} />
        <Route path='/documentLoad' element={<DocumentLoadPage companyId={companyId} />} />
        <Route path='/documentLoadLibreDTE' element={<DocumentLoadLibreDTEPage companyId={companyId} />} />
        <Route path='/flowOperation' element={<FlowOperationPage companyId={companyId} />} />
        <Route path='/documentLoadManual' element={<DocumentLoadManualPage companyId={companyId} />} />
        <Route path='/movementAutomaticLoad' element={<MovementAutomaticLoadPage companyId={companyId} />} />
        <Route path='/movementManualLoad' element={<MovementManualLoadPage companyId={companyId} />} />
        <Route path='/movementsReconciliation' element={<MovementReconciliationPage companyId={companyId} />} />
        <Route path='/nc' element={<NcPage />} />
        <Route path='/accountsList' element={<FlowAccountCard />} />
        <Route path='/accountingDocuments' element={<ReconciliationDocumentsPage companyId={companyId} />} />
        <Route path='/accountBalanceReport' element={<AccountBalanceReportPage />} />
        <Route path='/mainDashboard' element={<MainDashboard />} />
        <Route path='/accountReceivableLetter' element={<AccountReceivableLetterPage />} />
      </Routes>
    </div>
  );
};

export default AppContent;
