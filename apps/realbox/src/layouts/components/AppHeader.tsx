import React, { useState } from 'react';
import { Modal, List, Avatar } from 'antd';
import { BankOutlined } from '@ant-design/icons';
import { useSession } from '../../contexts/SessionContext';
import DocumentsServices from '../../services/DocumentsServices';
import FlowService from '../../services/flow.service';
import { Company } from '../../types/company.interface';
import DemoBanner from '../../components/General/DemoBanner';
import moment from 'moment';
import { useLocation } from 'react-router-dom';

interface AppHeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  colorBgContainer: string;
}

const ROUTE_TITLES: Record<string, { icon: string; title: string; sub: string }> = {
  '/mainDashboard': { icon: 'dashboard', title: 'Tablero General', sub: 'Resumen de cuentas e instrumentos financieros' },
  '/setup': { icon: 'business', title: 'Gestión Administrativa', sub: 'Empresas' },
  '/accounts': { icon: 'account_tree', title: 'Plan de Cuentas', sub: 'Gestión Administrativa' },
  '/contacts': { icon: 'contacts', title: 'Contactos', sub: 'Gestión Administrativa' },
  '/config': { icon: 'tune', title: 'Configuración', sub: 'Gestión Administrativa' },
  '/flowAccount': { icon: 'account_balance', title: 'Bancos / Flujos', sub: 'Gestión Administrativa' },
  '/documentLoad': { icon: 'receipt_long', title: 'Saldos Iniciales', sub: 'Gestión Documental' },
  '/documentLoadManual': { icon: 'edit_note', title: 'Registro Manual', sub: 'Gestión Documental' },
  '/documentLoadLibreDTE': { icon: 'sync_alt', title: 'Conexión SII', sub: 'Gestión Documental' },
  '/accountingDocuments': { icon: 'description', title: 'Documentos', sub: 'Gestión Documental' },
  '/nc': { icon: 'note_alt', title: 'Nota de Crédito/Débito', sub: 'Gestión Documental' },
  '/accountsList': { icon: 'compare_arrows', title: 'Conciliación Bancaria', sub: 'Gestión Financiera' },
  '/movementAutomaticLoad': { icon: 'cloud_download', title: 'Carga Automática', sub: 'Gestión Financiera' },
  '/movementManualLoad': { icon: 'add_circle_outline', title: 'Carga Manual', sub: 'Gestión Financiera' },
  '/movementsReconciliation': { icon: 'check_circle_outline', title: 'Reconciliación', sub: 'Gestión Financiera' },
  '/visualizer': { icon: 'show_chart', title: 'Visualizador por Flujo', sub: 'Gestión Financiera' },
  '/consolidateViewer': { icon: 'bar_chart', title: 'Visualizador Consolidado', sub: 'Gestión Financiera' },
  '/accountBalanceReport': { icon: 'summarize', title: 'Resumen de Saldos', sub: 'Gestión Financiera' },
  '/accountReceivableLetter': { icon: 'mail_outline', title: 'Cartas de Aviso', sub: 'Gestión de Cobranzas' },
};

const AppHeader: React.FC<AppHeaderProps> = ({ collapsed, setCollapsed, colorBgContainer }) => {
  const { session, updateSession } = useSession();
  const location = useLocation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);

  const routeInfo = ROUTE_TITLES[location.pathname] || {
    icon: 'dashboard', title: 'Suite Financiera', sub: '',
  };

  const showCompanyModal = async () => {
    setLoading(true);
    try {
      const data = await DocumentsServices.getCompanies(session.subscriber.id!);
      setCompanies(data);
      setIsModalOpen(true);
    } catch (error) {
      console.error('Error al cargar las compañías:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompanySelect = async (company: Company) => {
    try {
      updateSession({ ...session, defaultCompany: { id: company.id, name: company.name, rut: company.rut } });
      const defaultAccount = await FlowService.getDefaultOrFirstActiveAccount(company.id);
      if (defaultAccount) {
        const activeOperation = defaultAccount.cashFlowOperations[0];
        updateSession({
          ...session,
          defaultCompany: { id: company.id, name: company.name, rut: company.rut, apiServiceSII: !!company?.passwordApiService },
          defaultFlowAccount: {
            id: defaultAccount.id,
            name: defaultAccount.name || '',
            accountNumber: Number(defaultAccount.accountNumber),
            flowOperationId: activeOperation?.id || 0,
          },
          activePeriod: moment(activeOperation?.period, 'YYYY-MM-DD').toDate(),
        });
      }
    } catch (error) {
      console.error('Error al obtener la cuenta por defecto:', error);
    } finally {
      setIsModalOpen(false);
    }
  };

  return (
    <>
      <header style={{
        height: 'var(--topbar-h)',
        flexShrink: 0,
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 22px',
        gap: 10,
      }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          <span className="ms" style={{ fontSize: 18, color: 'var(--blue-lt)', flexShrink: 0 }}>
            {routeInfo.icon}
          </span>
          <h3 style={{ fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap', margin: 0 }}>
            {routeInfo.title}
          </h3>
          {routeInfo.sub && (
            <>
              <span className="ms" style={{ fontSize: 16, color: 'var(--border-sub)', flexShrink: 0 }}>chevron_right</span>
              <span style={{ fontSize: 12, color: 'var(--text-dim)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {routeInfo.sub}
              </span>
            </>
          )}
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {/* Demo banner */}
          <DemoBanner />

          {/* Company selector */}
          <div
            onClick={showCompanyModal}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              background: 'rgba(255,255,255,.04)',
              border: '1px solid var(--border-sub)',
              borderRadius: 8, padding: '6px 13px',
              cursor: 'pointer', transition: 'all .15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,.08)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,.04)')}
          >
            <span className="ms" style={{ fontSize: 14, color: 'var(--text-dim)' }}>business</span>
            <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>Empresa:</span>
            <strong style={{ fontSize: 12, fontWeight: 700 }}>
              {session.defaultCompany?.name || 'Seleccionar empresa'}
            </strong>
          </div>
        </div>
      </header>

      {/* Modal de selección de empresa */}
      <Modal
        title={
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BankOutlined />
            <span>Seleccionar Empresa</span>
          </span>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={500}
      >
        <List
          loading={loading}
          dataSource={companies}
          renderItem={(company) => (
            <List.Item style={{ cursor: 'pointer' }} onClick={() => handleCompanySelect(company)}>
              <List.Item.Meta
                avatar={<Avatar icon={<BankOutlined />} />}
                title={company.name}
                description={company.rut}
              />
            </List.Item>
          )}
        />
      </Modal>
    </>
  );
};

export default AppHeader;
