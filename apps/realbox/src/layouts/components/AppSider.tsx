import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSession } from '../../contexts/SessionContext';
import { useNavigate } from 'react-router-dom';
import ModalChangePassword from './ModalChangePassword';

interface AppSiderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

interface NavItem {
  icon: string;
  label: string;
  path?: string;
  children?: { icon: string; label: string; path: string }[];
}

const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: 'Principal',
    items: [
      { icon: 'dashboard', label: 'Tablero General', path: '/mainDashboard' },
    ],
  },
  {
    label: 'Gestión',
    items: [
      {
        icon: 'admin_panel_settings',
        label: 'Gestión Administrativa',
        children: [
          { icon: 'business', label: 'Empresa', path: '/setup' },
          { icon: 'account_balance', label: 'Bancos / Flujos', path: '/flowAccount' },
          { icon: 'account_tree', label: 'Plan de Cuentas', path: '/accounts' },
          { icon: 'contacts', label: 'Contactos', path: '/contacts' },
          { icon: 'tune', label: 'Configuración', path: '/config' },
        ],
      },
      {
        icon: 'folder_open',
        label: 'Gestión Documental',
        children: [
          { icon: 'receipt_long', label: 'Saldos Iniciales', path: '/documentLoad' },
          { icon: 'edit_note', label: 'Registro Manual Ventas/Compras', path: '/documentLoadManual' },
          { icon: 'sync_alt', label: 'Conexión Automática SII', path: '/documentLoadLibreDTE' },
          { icon: 'description', label: 'Documentos', path: '/accountingDocuments' },
          { icon: 'note_alt', label: 'Nota de Crédito/Débito', path: '/nc' },
        ],
      },
      {
        icon: 'account_balance_wallet',
        label: 'Gestión Financiera',
        children: [
          { icon: 'compare_arrows', label: 'Conciliación Bancaria', path: '/accountsList' },
          { icon: 'cloud_download', label: 'Carga Automática Movimientos', path: '/movementAutomaticLoad' },
          { icon: 'add_circle_outline', label: 'Carga Manual Movimientos', path: '/movementManualLoad' },
          { icon: 'check_circle_outline', label: 'Reconcilidación Documentos', path: '/movementsReconciliation' },
          { icon: 'show_chart', label: 'Visualizador por Flujo', path: '/visualizer' },
          { icon: 'bar_chart', label: 'Visualizador Consolidado', path: '/consolidateViewer' },
          { icon: 'summarize', label: 'Resumen de Saldos', path: '/accountBalanceReport' },
        ],
      },
      {
        icon: 'request_quote',
        label: 'Gestión de Cobranzas',
        children: [
          { icon: 'mail_outline', label: 'Cartas de aviso clientes', path: '/accountReceivableLetter' },
        ],
      },
    ],
  },
  {
    label: 'Sistema',
    items: [
      { icon: 'settings', label: 'Configuración', path: '/config' },
      { icon: 'help_outline', label: 'Centro de Ayuda', path: '#' },
    ],
  },
];

const AppSider: React.FC<AppSiderProps> = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { session, clearSession } = useSession();
  const [openSubs, setOpenSubs] = useState<Set<string>>(new Set());
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  const userInitial = session.user?.fullName?.charAt(0)?.toUpperCase() || 'U';

  const toggleSub = (label: string) => {
    setOpenSubs(prev => {
      const next = new Set(prev);
      next.has(label) ? next.delete(label) : next.add(label);
      return next;
    });
  };

  const isActive = (path?: string) => path && location.pathname === path;
  const isGroupActive = (item: NavItem) =>
    item.children?.some(c => location.pathname === c.path);

  return (
    <>
      <aside
        id="sidebar"
        style={{
          width: collapsed ? 'var(--sidebar-col)' : 'var(--sidebar-w)',
          flexShrink: 0,
          background: 'var(--bg-card)',
          borderRight: '1px solid var(--border)',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transition: 'width .28s cubic-bezier(.4,0,.2,1)',
          position: 'relative',
          zIndex: 200,
        }}
        className={collapsed ? 'collapsed' : ''}
      >
        {/* Logo bar */}
        <div style={{
          height: 'var(--topbar-h)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '0 14px',
          borderBottom: '1px solid var(--border)',
          flexShrink: 0,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9, flexShrink: 0,
            background: 'linear-gradient(135deg, var(--blue) 0%, #2563eb 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span className="ms" style={{ fontSize: 19, color: '#fff' }}>account_balance</span>
          </div>
          {!collapsed && (
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <strong style={{ fontSize: 13, fontWeight: 800, display: 'block', whiteSpace: 'nowrap' }}>
                Suite Financiera
              </strong>
              <span style={{ fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--gold)', whiteSpace: 'nowrap' }}>
                by Stareon
              </span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expandir menú' : 'Contraer menú'}
            style={{
              width: collapsed ? 38 : 30,
              height: collapsed ? 38 : 30,
              borderRadius: collapsed ? 10 : 7,
              flexShrink: 0,
              background: collapsed ? 'rgba(26,86,219,.18)' : 'transparent',
              border: `1px solid ${collapsed ? 'rgba(91,156,255,.45)' : 'var(--border-sub)'}`,
              color: collapsed ? 'var(--blue-lt)' : 'var(--text-dim)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all .2s',
              margin: collapsed ? '0 auto' : undefined,
            }}
          >
            <span className="ms" style={{ fontSize: 17 }}>
              {collapsed ? 'menu' : 'menu_open'}
            </span>
          </button>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '10px 8px' }}>
          {NAV_GROUPS.map(group => (
            <div key={group.label} style={{ marginBottom: 6 }}>
              {/* Group label */}
              <div style={{
                fontSize: 9, fontWeight: 700, letterSpacing: '.16em',
                textTransform: 'uppercase', color: 'var(--text-dim)',
                padding: '10px 10px 5px',
                whiteSpace: 'nowrap', overflow: 'hidden',
                opacity: collapsed ? 0 : 1,
                transition: 'opacity .2s',
                pointerEvents: collapsed ? 'none' : undefined,
              }}>
                {group.label}
              </div>

              {group.items.map(item => {
                const hasChildren = !!(item.children?.length);
                const isOpen = openSubs.has(item.label);
                const isItemActive = isActive(item.path) || isGroupActive(item);

                return (
                  <div key={item.label} style={{ position: 'relative' }}>
                    {/* Nav item */}
                    <div
                      onClick={() => {
                        if (hasChildren) toggleSub(item.label);
                        else if (item.path && item.path !== '#') navigate(item.path);
                      }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 9,
                        padding: '9px 10px', borderRadius: 8,
                        color: isItemActive ? 'var(--blue-lt)' : 'var(--text-dim)',
                        fontSize: 13, fontWeight: isItemActive ? 700 : 500,
                        cursor: 'pointer', transition: 'all .15s',
                        whiteSpace: 'nowrap', overflow: 'hidden',
                        marginBottom: 1,
                        background: isItemActive ? 'rgba(26,86,219,.12)' : 'transparent',
                        border: `1px solid ${isItemActive ? 'rgba(26,86,219,.2)' : 'transparent'}`,
                      }}
                      onMouseEnter={e => {
                        if (!isItemActive) {
                          (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,.05)';
                          (e.currentTarget as HTMLDivElement).style.color = 'var(--text)';
                        }
                      }}
                      onMouseLeave={e => {
                        if (!isItemActive) {
                          (e.currentTarget as HTMLDivElement).style.background = 'transparent';
                          (e.currentTarget as HTMLDivElement).style.color = 'var(--text-dim)';
                        }
                      }}
                    >
                      <span className="ms" style={{ fontSize: 20, flexShrink: 0 }}>{item.icon}</span>
                      <span style={{
                        flex: 1, overflow: 'hidden',
                        opacity: collapsed ? 0 : 1,
                        width: collapsed ? 0 : undefined,
                        transition: 'opacity .2s',
                        pointerEvents: collapsed ? 'none' : undefined,
                      }}>
                        {item.label}
                      </span>
                      {hasChildren && !collapsed && (
                        <span className="ms" style={{
                          fontSize: 14, flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform .2s',
                        }}>expand_more</span>
                      )}
                      {/* Tooltip on collapsed */}
                      {collapsed && (
                        <span style={{
                          position: 'absolute',
                          left: 'calc(var(--sidebar-col) + 8px)',
                          top: '50%', transform: 'translateY(-50%)',
                          background: 'var(--bg-card2)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)', fontSize: 12, fontWeight: 600,
                          padding: '6px 12px', borderRadius: 8,
                          whiteSpace: 'nowrap', pointerEvents: 'none',
                          opacity: 0, transition: 'opacity .15s',
                          zIndex: 999,
                          boxShadow: '0 6px 24px rgba(0,0,0,.35)',
                        }}
                          className="sb-tooltip"
                        >{item.label}</span>
                      )}
                    </div>

                    {/* Sub-items */}
                    {hasChildren && !collapsed && (
                      <div style={{
                        overflow: 'hidden',
                        maxHeight: isOpen ? 400 : 0,
                        transition: 'max-height .22s ease',
                      }}>
                        {item.children!.map(child => (
                          <Link
                            key={child.path}
                            to={child.path}
                            style={{
                              display: 'flex', alignItems: 'center', gap: 8,
                              padding: '7px 10px 7px 38px', borderRadius: 7,
                              fontSize: 12,
                              color: isActive(child.path) ? 'var(--gold)' : 'var(--text-dim)',
                              fontWeight: isActive(child.path) ? 600 : 400,
                              cursor: 'pointer', transition: 'all .15s',
                              whiteSpace: 'nowrap', overflow: 'hidden',
                              marginBottom: 1,
                              textDecoration: 'none',
                            }}
                            onMouseEnter={e => {
                              if (!isActive(child.path)) {
                                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,.04)';
                                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text)';
                              }
                            }}
                            onMouseLeave={e => {
                              if (!isActive(child.path)) {
                                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-dim)';
                              }
                            }}
                          >
                            <span className="ms" style={{ fontSize: 15, flexShrink: 0 }}>{child.icon}</span>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div style={{
          padding: '12px 8px',
          borderTop: '1px solid var(--border)',
          flexShrink: 0,
        }}>
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 9,
              padding: '8px 9px', borderRadius: 8, cursor: 'pointer',
              background: 'rgba(255,255,255,.03)',
              border: '1px solid var(--border-sub)',
              transition: 'all .15s', overflow: 'hidden',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,.07)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,.03)')}
            onClick={() => setIsChangePasswordOpen(true)}
          >
            <div style={{
              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--blue) 0%, var(--gold) 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 800, color: '#fff',
            }}>
              {userInitial}
            </div>
            {!collapsed && (
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {session.user?.fullName || 'Usuario'}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', whiteSpace: 'nowrap' }}>
                  {session.defaultCompany?.name || 'Suite Financiera'}
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      <ModalChangePassword
        isChangePasswordModalOpen={isChangePasswordOpen}
        onCancel={() => setIsChangePasswordOpen(false)}
      />
    </>
  );
};

export default AppSider;
