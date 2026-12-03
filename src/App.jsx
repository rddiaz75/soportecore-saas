import React, { useState, useEffect, useMemo } from 'react';
import {
  Shield,
  ShieldAlert,
  Ticket,
  Package,
  Users,
  History,
  LogOut,
  Menu,
  X,
  Plus,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Wrench,
  Building2,
  KeyRound,
  ArrowRightLeft,
  Download,
  Upload,
  Camera,
  Lock,
  Eye,
  Layers,
  Database,
  Wifi,
  WifiOff,
  RefreshCw,
  UploadCloud,
  Inbox,
  Zap,
  Sliders,
  UserPlus,
  Activity,
  Info,
  Sun,
  Moon,
} from 'lucide-react';

// ============================================================================
// CONSTANTES, MAQUINA DE ESTADOS Y UTILIDADES
// ============================================================================

const DB_STORAGE_KEY = 'soportecore_saas_db_v2';
const SESSION_STORAGE_KEY = 'soportecore_saas_session_v2';
const OUTBOX_STORAGE_KEY = 'soportecore_saas_outbox_v2';
const IDEM_CACHE_KEY = 'soportecore_saas_idem_v2';
const THEME_STORAGE_KEY = 'soportecore_saas_theme_v1';
const DEMO_TOTP_CODE = '482910';

const DARK_THEME_CSS = `
  .sc-dark {
    color-scheme: dark;
    background-color: #0b1120 !important;
    color: #f1f5f9 !important;
  }
  .sc-dark aside.bg-slate-900 {
    background-color: #070b14 !important;
    border-right: 1px solid #1e293b;
  }
  .sc-dark .bg-slate-50,
  .sc-dark .bg-slate-50\\/70 {
    background-color: #0b1120 !important;
  }
  .sc-dark .bg-white {
    background-color: #111827 !important;
  }
  .sc-dark .bg-slate-100 {
    background-color: #1e293b !important;
  }
  .sc-dark .hover\\:bg-slate-50:hover,
  .sc-dark .hover\\:bg-slate-50\\/70:hover,
  .sc-dark .hover\\:bg-slate-100:hover {
    background-color: #1e293b !important;
  }
  .sc-dark .border-slate-200,
  .sc-dark .border-slate-300,
  .sc-dark .border-slate-100 {
    border-color: #1f2937 !important;
  }
  .sc-dark .divide-slate-100 > :not([hidden]) ~ :not([hidden]) {
    border-color: #1f2937 !important;
  }
  .sc-dark .text-slate-900 {
    color: #f8fafc !important;
  }
  .sc-dark .text-slate-800 {
    color: #e2e8f0 !important;
  }
  .sc-dark .text-slate-700 {
    color: #cbd5e1 !important;
  }
  .sc-dark .text-slate-600 {
    color: #94a3b8 !important;
  }
  .sc-dark .text-slate-500 {
    color: #94a3b8 !important;
  }
  .sc-dark .text-slate-400 {
    color: #64748b !important;
  }
  .sc-dark input,
  .sc-dark select,
  .sc-dark textarea {
    background-color: #0f172a !important;
    color: #f1f5f9 !important;
    border-color: #334155 !important;
  }
  .sc-dark input::placeholder,
  .sc-dark textarea::placeholder {
    color: #64748b !important;
  }
  .sc-dark button.bg-slate-900 {
    background-color: #334155 !important;
    color: #f8fafc !important;
  }
  .sc-dark button.bg-slate-900:hover {
    background-color: #475569 !important;
  }
  .sc-dark .bg-indigo-50,
  .sc-dark .bg-indigo-50\\/70 {
    background-color: rgba(79, 70, 229, 0.16) !important;
    border-color: rgba(99, 102, 241, 0.35) !important;
  }
  .sc-dark .text-indigo-700,
  .sc-dark .text-indigo-800,
  .sc-dark .text-indigo-900 {
    color: #a5b4fc !important;
  }
  .sc-dark .bg-emerald-50,
  .sc-dark .bg-emerald-100 {
    background-color: rgba(16, 185, 129, 0.16) !important;
    border-color: rgba(16, 185, 129, 0.35) !important;
  }
  .sc-dark .text-emerald-700,
  .sc-dark .text-emerald-800,
  .sc-dark .text-emerald-900 {
    color: #6ee7b7 !important;
  }
  .sc-dark .bg-rose-50,
  .sc-dark .bg-rose-50\\/50,
  .sc-dark .bg-rose-100 {
    background-color: rgba(244, 63, 94, 0.15) !important;
    border-color: rgba(244, 63, 94, 0.35) !important;
  }
  .sc-dark .text-rose-700,
  .sc-dark .text-rose-800,
  .sc-dark .text-rose-900 {
    color: #fda4af !important;
  }
  .sc-dark .bg-amber-50,
  .sc-dark .bg-amber-100 {
    background-color: rgba(245, 158, 11, 0.16) !important;
    border-color: rgba(245, 158, 11, 0.35) !important;
  }
  .sc-dark .text-amber-800,
  .sc-dark .text-amber-900 {
    color: #fcd34d !important;
  }
  .sc-dark .bg-purple-50,
  .sc-dark .bg-purple-50\\/40,
  .sc-dark .bg-purple-100 {
    background-color: rgba(168, 85, 247, 0.16) !important;
    border-color: rgba(168, 85, 247, 0.35) !important;
  }
  .sc-dark .text-purple-700,
  .sc-dark .text-purple-800,
  .sc-dark .text-purple-900 {
    color: #d8b4fe !important;
  }
  .sc-dark .bg-sky-100,
  .sc-dark .bg-blue-100 {
    background-color: rgba(56, 189, 248, 0.16) !important;
    border-color: rgba(56, 189, 248, 0.35) !important;
  }
  .sc-dark .text-sky-800,
  .sc-dark .text-blue-700,
  .sc-dark .text-blue-800 {
    color: #7dd3fc !important;
  }
  .sc-dark .bg-indigo-100 {
    background-color: rgba(99, 102, 241, 0.2) !important;
    border-color: rgba(99, 102, 241, 0.38) !important;
  }
`;

const uuidv4 = () =>
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });

const uid = (prefix = 'id') =>
  `${prefix}_${Math.random().toString(36).slice(2, 8)}_${Date.now().toString(36)}`;

const hoursAgo = (h) => new Date(Date.now() - h * 3600 * 1000).toISOString();

const formatDate = (iso) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('es-ES', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
};

const formatTimer = (sec) => {
  if (sec == null || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const simulateIp = () => `190.120.${Math.floor(Math.random() * 200) + 10}.${Math.floor(Math.random() * 220) + 15}`;

const TICKET_STATUSES = [
  'OPEN',
  'ASSIGNED',
  'IN_TRANSIT',
  'IN_WORKSHOP',
  'WAITING_PART',
  'RESOLVED',
  'CLOSED',
];

const STATUS_META = {
  OPEN: {
    label: 'Abierto',
    color: 'bg-slate-100 text-slate-800 border-slate-300',
    sla: 'SLA Corriendo',
    slaColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  ASSIGNED: {
    label: 'Asignado',
    color: 'bg-sky-100 text-sky-800 border-sky-300',
    sla: 'SLA Corriendo',
    slaColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  IN_TRANSIT: {
    label: 'En Ruta / Sitio',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    sla: 'SLA Corriendo',
    slaColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  IN_WORKSHOP: {
    label: 'En Taller',
    color: 'bg-purple-100 text-purple-800 border-purple-300',
    sla: 'SLA Corriendo',
    slaColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  WAITING_PART: {
    label: 'Esperando Repuesto',
    color: 'bg-amber-100 text-amber-900 border-amber-300',
    sla: 'SLA Pausado',
    slaColor: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  RESOLVED: {
    label: 'Resuelto',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    sla: 'SLA Detenido',
    slaColor: 'bg-slate-100 text-slate-600 border-slate-200',
  },
  CLOSED: {
    label: 'Cerrado (Inmutable)',
    color: 'bg-slate-800 text-white border-slate-900',
    sla: 'Finalizado',
    slaColor: 'bg-slate-100 text-slate-500 border-slate-200',
  },
};

const VALID_TRANSITIONS = {
  OPEN: ['ASSIGNED'],
  ASSIGNED: ['IN_TRANSIT', 'IN_WORKSHOP', 'WAITING_PART'],
  IN_TRANSIT: ['RESOLVED', 'IN_WORKSHOP', 'WAITING_PART'],
  IN_WORKSHOP: ['WAITING_PART', 'RESOLVED'],
  WAITING_PART: ['IN_TRANSIT', 'IN_WORKSHOP'],
  RESOLVED: ['CLOSED', 'IN_TRANSIT', 'IN_WORKSHOP'],
  CLOSED: [],
};

const PRIORITY_META = {
  LOW: { label: 'Baja', color: 'bg-slate-100 text-slate-700' },
  MEDIUM: { label: 'Media', color: 'bg-blue-100 text-blue-700' },
  HIGH: { label: 'Alta', color: 'bg-amber-100 text-amber-800' },
  CRITICAL: { label: 'Crítica', color: 'bg-rose-100 text-rose-800' },
};

const ROLE_LABELS = {
  SUPERADMIN: 'Desarrollador (SuperAdmin)',
  TENANT_ADMIN: 'Admin Empresa',
  SUPERVISOR: 'Supervisor',
  TECHNICIAN: 'Técnico de Campo',
  CLIENT: 'Cliente',
};

function createInitialDb() {
  return {
    tenants: [
      {
        id: 'tenant_alfa',
        name: 'TecnoSoporte Alfa S.A.',
        slug: 'alfa',
        plan: 'enterprise',
        activeModules: { tickets: true, inventory: true, workshop: true },
        isActive: true,
        createdAt: hoursAgo(720),
      },
      {
        id: 'tenant_beta',
        name: 'Redes & Cloud Beta Ltda.',
        slug: 'beta',
        plan: 'standard',
        activeModules: { tickets: true, inventory: true, workshop: false },
        isActive: true,
        createdAt: hoursAgo(480),
      },
    ],
    users: [
      {
        id: 'user_superadmin',
        tenantId: null,
        email: 'dev@soportecore.com',
        password: 'demo',
        fullName: 'Elena Vance (Desarrolladora)',
        role: 'SUPERADMIN',
        isVerified: true,
        isActive: true,
        createdAt: hoursAgo(1000),
      },
      {
        id: 'user_alfa_admin',
        tenantId: 'tenant_alfa',
        email: 'admin@alfa.com',
        password: 'demo',
        fullName: 'Laura Méndez',
        role: 'TENANT_ADMIN',
        isVerified: true,
        isActive: true,
        createdAt: hoursAgo(700),
      },
      {
        id: 'user_alfa_tech1',
        tenantId: 'tenant_alfa',
        email: 'tecnico@alfa.com',
        password: 'demo',
        fullName: 'Carlos Ruiz',
        role: 'TECHNICIAN',
        isVerified: true,
        isActive: true,
        createdAt: hoursAgo(620),
      },
      {
        id: 'user_beta_admin',
        tenantId: 'tenant_beta',
        email: 'admin@beta.com',
        password: 'demo',
        fullName: 'Marcos Silva',
        role: 'TENANT_ADMIN',
        isVerified: true,
        isActive: true,
        createdAt: hoursAgo(450),
      },
      {
        id: 'user_beta_tech1',
        tenantId: 'tenant_beta',
        email: 'tecnico@beta.com',
        password: 'demo',
        fullName: 'Sofía Castro',
        role: 'TECHNICIAN',
        isVerified: true,
        isActive: true,
        createdAt: hoursAgo(400),
      },
    ],
    invitations: [
      {
        id: 'inv_1',
        tenantId: 'tenant_alfa',
        code: 'ALFA-TECH-2026',
        email: 'nuevo.tecnico@alfa.com',
        role: 'TECHNICIAN',
        used: false,
        createdAt: hoursAgo(12),
      },
    ],
    customFieldDefinitions: [
      {
        id: 'cf_1',
        tenantId: 'tenant_alfa',
        entityType: 'TICKET',
        fieldKey: 'numero_contrato',
        label: 'Número de Contrato',
        dataType: 'TEXT',
        options: [],
        isRequired: true,
        isActive: true,
      },
      {
        id: 'cf_2',
        tenantId: 'tenant_alfa',
        entityType: 'TICKET',
        fieldKey: 'equipo_en_garantia',
        label: 'Equipo en Garantía',
        dataType: 'BOOLEAN',
        options: [],
        isRequired: false,
        isActive: true,
      },
      {
        id: 'cf_3',
        tenantId: 'tenant_alfa',
        entityType: 'TICKET',
        fieldKey: 'zona_cobertura',
        label: 'Zona de Cobertura',
        dataType: 'SELECT',
        options: ['Norte', 'Centro', 'Sur', 'Remoto'],
        isRequired: false,
        isActive: true,
      },
      {
        id: 'cf_4',
        tenantId: 'tenant_beta',
        entityType: 'TICKET',
        fieldKey: 'nodo_fibra',
        label: 'Nodo de Fibra Óptica',
        dataType: 'TEXT',
        options: [],
        isRequired: true,
        isActive: true,
      },
    ],
    warehouses: [
      { id: 'wh_alfa_central', tenantId: 'tenant_alfa', name: 'Bodega Central Alfa', warehouseType: 'CENTRAL', technicianId: null },
      { id: 'wh_alfa_workshop', tenantId: 'tenant_alfa', name: 'Taller Electrónico Alfa', warehouseType: 'WORKSHOP', technicianId: null },
      { id: 'wh_alfa_tech1', tenantId: 'tenant_alfa', name: 'Maletín Móvil — Carlos Ruiz', warehouseType: 'TECHNICIAN', technicianId: 'user_alfa_tech1' },
      { id: 'wh_beta_central', tenantId: 'tenant_beta', name: 'Bodega Central Beta', warehouseType: 'CENTRAL', technicianId: null },
      { id: 'wh_beta_tech1', tenantId: 'tenant_beta', name: 'Unidad Móvil — Sofía Castro', warehouseType: 'TECHNICIAN', technicianId: 'user_beta_tech1' },
    ],
    products: [
      { id: 'prod_psu', tenantId: 'tenant_alfa', sku: 'PSU-750W', name: 'Fuente de Poder Redundante 750W', trackSerial: true, minStock: 2 },
      { id: 'prod_ssd', tenantId: 'tenant_alfa', sku: 'SSD-NVME-1T', name: 'Disco SSD NVMe 1TB Enterprise', trackSerial: true, minStock: 3 },
      { id: 'prod_patch', tenantId: 'tenant_alfa', sku: 'CAB-CAT6-3M', name: 'Patch Cord Cat6A 3m', trackSerial: false, minStock: 10 },
      { id: 'prod_ont', tenantId: 'tenant_beta', sku: 'ONT-GPON-2', name: 'Módem ONT GPON Dual Band', trackSerial: true, minStock: 4 },
    ],
    inventoryBalances: [
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_central', productId: 'prod_psu', quantity: 10, updatedAt: hoursAgo(20) },
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_workshop', productId: 'prod_psu', quantity: 2, updatedAt: hoursAgo(20) },
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_tech1', productId: 'prod_psu', quantity: 2, updatedAt: hoursAgo(10) },
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_central', productId: 'prod_ssd', quantity: 8, updatedAt: hoursAgo(20) },
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_workshop', productId: 'prod_ssd', quantity: 3, updatedAt: hoursAgo(15) },
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_tech1', productId: 'prod_ssd', quantity: 1, updatedAt: hoursAgo(8) },
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_central', productId: 'prod_patch', quantity: 35, updatedAt: hoursAgo(20) },
      { tenantId: 'tenant_alfa', warehouseId: 'wh_alfa_tech1', productId: 'prod_patch', quantity: 8, updatedAt: hoursAgo(8) },
      { tenantId: 'tenant_beta', warehouseId: 'wh_beta_central', productId: 'prod_ont', quantity: 15, updatedAt: hoursAgo(24) },
      { tenantId: 'tenant_beta', warehouseId: 'wh_beta_tech1', productId: 'prod_ont', quantity: 3, updatedAt: hoursAgo(10) },
    ],
    inventoryMovements: [
      {
        id: 'mov_init_1',
        tenantId: 'tenant_alfa',
        productId: 'prod_psu',
        fromWarehouseId: 'wh_alfa_central',
        toWarehouseId: 'wh_alfa_tech1',
        ticketId: null,
        movementType: 'TRANSFER',
        quantity: 2,
        serialNumber: null,
        reason: 'Dotación inicial ruta Norte',
        performedBy: 'user_alfa_admin',
        createdAt: hoursAgo(10),
      },
    ],
    tickets: [
      {
        id: 'tck_alfa_1',
        tenantId: 'tenant_alfa',
        ticketCode: 'ALFA-1001',
        clientName: 'Clínica San Lucas',
        assignedTechId: 'user_alfa_tech1',
        status: 'IN_TRANSIT',
        priority: 'HIGH',
        title: 'Falla en fuente de poder servidor principal',
        description: 'El servidor se reinicia al superar 60% de carga. Técnico en sitio.',
        customData: { numero_contrato: 'CTR-2026-884', equipo_en_garantia: true, zona_cobertura: 'Norte' },
        createdAt: hoursAgo(5),
        updatedAt: hoursAgo(2),
        closedAt: null,
      },
      {
        id: 'tck_alfa_2',
        tenantId: 'tenant_alfa',
        ticketCode: 'ALFA-1002',
        clientName: 'Logística Andina',
        assignedTechId: 'user_alfa_tech1',
        status: 'IN_WORKSHOP',
        priority: 'MEDIUM',
        title: 'Diagnóstico de arreglo RAID en banco de taller',
        description: 'Equipo ingresado a taller para reemplazo de unidad NVMe degradada.',
        customData: { numero_contrato: 'CTR-2026-510', equipo_en_garantia: false, zona_cobertura: 'Centro' },
        createdAt: hoursAgo(18),
        updatedAt: hoursAgo(6),
        closedAt: null,
      },
      {
        id: 'tck_beta_1',
        tenantId: 'tenant_beta',
        ticketCode: 'BETA-2001',
        clientName: 'Hotel Mirador',
        assignedTechId: 'user_beta_tech1',
        status: 'IN_TRANSIT',
        priority: 'CRITICAL',
        title: 'Caída enlace GPON piso 4',
        description: 'Sin señal óptica en ONT principal.',
        customData: { nodo_fibra: 'NODO-ESTE-09' },
        createdAt: hoursAgo(3),
        updatedAt: hoursAgo(1),
        closedAt: null,
      },
    ],
    ticketEvents: [
      {
        id: 'ev_1',
        tenantId: 'tenant_alfa',
        ticketId: 'tck_alfa_1',
        actorUserId: 'user_alfa_admin',
        eventType: 'STATUS_CHANGE',
        payload: { from: 'OPEN', to: 'ASSIGNED', comment: 'Asignado a Carlos Ruiz.' },
        createdAt: hoursAgo(4),
      },
      {
        id: 'ev_2',
        tenantId: 'tenant_alfa',
        ticketId: 'tck_alfa_1',
        actorUserId: 'user_alfa_tech1',
        eventType: 'STATUS_CHANGE',
        payload: { from: 'ASSIGNED', to: 'IN_TRANSIT', comment: 'Técnico llegó a Clínica San Lucas.' },
        createdAt: hoursAgo(2),
      },
    ],
    impersonationSessions: [],
    auditLogs: [
      {
        id: 'aud_init_1',
        tenantId: 'tenant_alfa',
        actorUserId: 'user_alfa_admin',
        actorName: 'Laura Méndez',
        impersonatedById: null,
        impersonatedByName: null,
        action: 'INSERT',
        entityTable: 'inventory_movements',
        entityId: 'mov_init_1',
        oldValues: null,
        newValues: { movementType: 'TRANSFER', productId: 'prod_psu', quantity: 2 },
        ipAddress: '190.120.44.18',
        createdAt: hoursAgo(10),
      },
    ],
  };
}

export default function App() {
  const [db, setDb] = useState(() => {
    try {
      const saved = localStorage.getItem(DB_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return createInitialDb();
  });

  const [session, setSession] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return null;
  });

  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [impRemainingSec, setImpRemainingSec] = useState(null);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // fallback
    }
    return 'light';
  });

  const [isOffline, setIsOffline] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState({ current: 0, total: 0, label: '' });

  const [outbox, setOutbox] = useState(() => {
    try {
      const saved = localStorage.getItem(OUTBOX_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [idemCache, setIdemCache] = useState(() => {
    try {
      const saved = localStorage.getItem(IDEM_CACHE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
    } catch {
      // ignore
    }
  }, [db]);

  useEffect(() => {
    try {
      if (session) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [session]);

  useEffect(() => {
    try {
      localStorage.setItem(OUTBOX_STORAGE_KEY, JSON.stringify(outbox));
    } catch {
      // ignore
    }
  }, [outbox]);

  useEffect(() => {
    try {
      localStorage.setItem(IDEM_CACHE_KEY, JSON.stringify(idemCache));
    } catch {
      // ignore
    }
  }, [idemCache]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const pushToast = (message, type = 'success') => {
    const id = uid('toast');
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const currentUser = useMemo(
    () => db.users.find((u) => u.id === session?.userId) || null,
    [db.users, session?.userId],
  );

  const isImpersonating = Boolean(session?.impersonation);
  const isSuperAdminConsole = currentUser?.role === 'SUPERADMIN' && !isImpersonating;
  const effectiveTenantId = isImpersonating
    ? session.impersonation.targetTenantId
    : currentUser?.tenantId || null;

  const effectiveTenant = useMemo(
    () => db.tenants.find((t) => t.id === effectiveTenantId) || null,
    [db.tenants, effectiveTenantId],
  );

  const effectiveRole = isImpersonating ? 'TENANT_ADMIN' : currentUser?.role;
  const canUseOfflineMode = !isSuperAdminConsole && (effectiveRole === 'TECHNICIAN' || isImpersonating);

  const mutateWithAudit = (updater, auditSpec) => {
    setDb((prev) => {
      const next = updater(prev);
      if (!auditSpec) return next;
      const log = {
        id: uid('aud'),
        tenantId: auditSpec.tenantId ?? effectiveTenantId,
        actorUserId: currentUser?.id || 'system',
        actorName: currentUser?.fullName || 'Sistema',
        impersonatedById: isImpersonating ? session.impersonation.developerId : null,
        impersonatedByName: isImpersonating ? session.impersonation.developerName : null,
        action: auditSpec.action || 'UPDATE',
        entityTable: auditSpec.entityTable,
        entityId: auditSpec.entityId || null,
        oldValues: auditSpec.oldValues ?? null,
        newValues: auditSpec.newValues ?? null,
        ipAddress: simulateIp(),
        createdAt: new Date().toISOString(),
      };
      return { ...next, auditLogs: [log, ...next.auditLogs] };
    });
  };

  const revokeImpersonation = (expired = false) => {
    if (!session?.impersonation) return;
    const imp = session.impersonation;
    const nowIso = new Date().toISOString();
    mutateWithAudit(
      (prev) => ({
        ...prev,
        impersonationSessions: prev.impersonationSessions.map((s) =>
          s.id === imp.sessionId ? { ...s, revokedAt: nowIso } : s,
        ),
      }),
      {
        tenantId: imp.targetTenantId,
        action: 'UPDATE',
        entityTable: 'impersonation_sessions',
        entityId: imp.sessionId,
        oldValues: { status: 'ACTIVE' },
        newValues: { status: expired ? 'EXPIRED' : 'REVOKED', revokedAt: nowIso },
      },
    );
    setSession((prev) => (prev ? { ...prev, impersonation: null } : null));
    setIsOffline(false);
    setActiveNav('superadmin');
    pushToast(
      expired
        ? 'La sesión de impersonación expiró automáticamente.'
        : 'Sesión de impersonación revocada. De vuelta en Consola SuperAdmin.',
      'info',
    );
  };

  useEffect(() => {
    if (!session?.impersonation?.expiresAt) {
      setImpRemainingSec(null);
      return;
    }
    const tick = () => {
      const diff = Math.floor((new Date(session.impersonation.expiresAt).getTime() - Date.now()) / 1000);
      if (diff <= 0) {
        setImpRemainingSec(0);
        revokeImpersonation(true);
      } else {
        setImpRemainingSec(diff);
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [session?.impersonation?.expiresAt]);

  const tenantOutbox = useMemo(
    () => outbox.filter((m) => m.tenantId === effectiveTenantId),
    [outbox, effectiveTenantId],
  );

  const pendingOutboxCount = useMemo(
    () =>
      tenantOutbox.filter((m) => ['PENDING', 'WAITING_MEDIA', 'IN_FLIGHT', 'CONFLICT'].includes(m.status))
        .length,
    [tenantOutbox],
  );

  const pendingTicketIds = useMemo(() => {
    const set = new Set();
    tenantOutbox.forEach((m) => {
      if (['PENDING', 'WAITING_MEDIA', 'IN_FLIGHT', 'CONFLICT'].includes(m.status)) {
        set.add(m.ticketId);
      }
    });
    return set;
  }, [tenantOutbox]);

  const projectedStockDeltas = useMemo(() => {
    const map = {};
    tenantOutbox.forEach((m) => {
      if (m.type === 'CONSUME_PART' && ['PENDING', 'WAITING_MEDIA', 'IN_FLIGHT'].includes(m.status)) {
        const key = `${m.payload.warehouseId}::${m.payload.productId}`;
        map[key] = (map[key] || 0) - Number(m.payload.quantity || 0);
      }
    });
    return map;
  }, [tenantOutbox]);

  const enqueueOfflineMutation = (mutation) => {
    const item = {
      id: uid('outbox'),
      tenantId: effectiveTenantId,
      idempotencyKey: uuidv4(),
      status: mutation.mediaFiles?.length ? 'WAITING_MEDIA' : 'PENDING',
      error: null,
      result: null,
      createdAt: new Date().toISOString(),
      ...mutation,
    };
    setOutbox((prev) => [...prev, item]);
    return item;
  };

  const syncOutbox = async () => {
    if (isSyncing) return;
    const queue = outbox.filter(
      (m) => m.tenantId === effectiveTenantId && ['WAITING_MEDIA', 'PENDING'].includes(m.status),
    );
    if (!queue.length) {
      pushToast('No hay mutaciones pendientes por sincronizar.', 'info');
      return;
    }

    setIsSyncing(true);
    const totalSteps = queue.length;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    let workingDb = JSON.parse(JSON.stringify(db));
    let workingIdem = { ...idemCache };
    const blockedTickets = new Set(
      outbox
        .filter((m) => m.tenantId === effectiveTenantId && m.status === 'CONFLICT')
        .map((m) => m.ticketId),
    );

    let syncedCount = 0;
    let conflictCount = 0;

    for (let i = 0; i < queue.length; i++) {
      const item = queue[i];
      if (blockedTickets.has(item.ticketId)) continue;

      if (item.status === 'WAITING_MEDIA' && item.mediaFiles?.length) {
        setSyncProgress({
          current: i + 1,
          total: totalSteps,
          label: `Subiendo ${item.mediaFiles.length} evidencia(s) vía Presigned URL a S3/R2...`,
        });
        await sleep(550);
        setOutbox((prev) =>
          prev.map((m) =>
            m.id === item.id
              ? {
                  ...m,
                  status: 'IN_FLIGHT',
                  mediaFiles: m.mediaFiles.map((f) => ({ ...f, uploaded: true })),
                }
              : m,
          ),
        );
      } else {
        setOutbox((prev) =>
          prev.map((m) => (m.id === item.id ? { ...m, status: 'IN_FLIGHT' } : m)),
        );
      }

      setSyncProgress({
        current: i + 1,
        total: totalSteps,
        label: `Sincronizando ${item.method} ${item.endpoint}...`,
      });
      await sleep(500);

      if (workingIdem[item.idempotencyKey]) {
        const cached = workingIdem[item.idempotencyKey];
        setOutbox((prev) =>
          prev.map((m) =>
            m.id === item.id ? { ...m, status: 'SYNCED', result: cached, error: null } : m,
          ),
        );
        syncedCount++;
        continue;
      }

      const nowIso = new Date().toISOString();

      if (item.type === 'CONSUME_PART') {
        const { warehouseId, productId, quantity, serialNumber } = item.payload;
        const ticket = workingDb.tickets.find((t) => t.id === item.ticketId);
        const prod = workingDb.products.find((p) => p.id === productId);
        const wh = workingDb.warehouses.find((w) => w.id === warehouseId);
        const balIdx = workingDb.inventoryBalances.findIndex(
          (b) => b.warehouseId === warehouseId && b.productId === productId,
        );
        const avail = balIdx >= 0 ? workingDb.inventoryBalances[balIdx].quantity : 0;

        let conflictError = null;
        if (!ticket || !['IN_TRANSIT', 'IN_WORKSHOP'].includes(ticket.status)) {
          conflictError = {
            code: 'INVALID_TRANSITION',
            message: `El ticket ${ticket?.ticketCode || ''} cambió a estado ${ticket?.status || 'desconocido'} en el servidor.`,
          };
        } else if (avail < quantity) {
          conflictError = {
            code: 'INSUFFICIENT_STOCK',
            message: `Stock insuficiente en servidor (${wh?.name}): disponible ${avail}, solicitado ${quantity}.`,
            available: avail,
            requested: quantity,
          };
        } else if (prod?.trackSerial && serialNumber) {
          const dup = workingDb.inventoryMovements.some(
            (mv) =>
              mv.tenantId === item.tenantId &&
              mv.movementType === 'TICKET_CONSUMPTION' &&
              mv.serialNumber &&
              mv.serialNumber.toLowerCase() === serialNumber.toLowerCase(),
          );
          if (dup) {
            conflictError = {
              code: 'SERIAL_ALREADY_USED',
              message: `El serial "${serialNumber}" ya fue consumido en otro ticket del servidor.`,
            };
          }
        }

        if (conflictError) {
          blockedTickets.add(item.ticketId);
          conflictCount++;
          setOutbox((prev) =>
            prev.map((m) => (m.id === item.id ? { ...m, status: 'CONFLICT', error: conflictError } : m)),
          );
          continue;
        }

        const movId = uid('mov');
        const newMov = {
          id: movId,
          tenantId: item.tenantId,
          productId,
          fromWarehouseId: warehouseId,
          toWarehouseId: null,
          ticketId: item.ticketId,
          movementType: 'TICKET_CONSUMPTION',
          quantity,
          serialNumber: serialNumber || null,
          reason: `Consumo offline sincronizado (${ticket.ticketCode})`,
          performedBy: currentUser.id,
          createdAt: nowIso,
        };
        const ev = {
          id: uid('ev'),
          tenantId: item.tenantId,
          ticketId: item.ticketId,
          actorUserId: currentUser.id,
          eventType: 'PART_USED',
          payload: {
            productName: prod.name,
            warehouseName: wh.name,
            quantity,
            serialNumber: newMov.serialNumber,
          },
          createdAt: nowIso,
        };
        const auditLog = {
          id: uid('aud'),
          tenantId: item.tenantId,
          actorUserId: currentUser.id,
          actorName: currentUser.fullName,
          impersonatedById: isImpersonating ? session.impersonation.developerId : null,
          impersonatedByName: isImpersonating ? session.impersonation.developerName : null,
          action: 'INSERT',
          entityTable: 'inventory_movements',
          entityId: movId,
          oldValues: { warehouse: wh.name, stockBefore: avail },
          newValues: { ...newMov, stockAfter: avail - quantity, idempotencyKey: item.idempotencyKey },
          ipAddress: simulateIp(),
          createdAt: nowIso,
        };

        workingDb.inventoryBalances[balIdx].quantity -= quantity;
        workingDb.inventoryBalances[balIdx].updatedAt = nowIso;
        workingDb.inventoryMovements.unshift(newMov);
        workingDb.ticketEvents.push(ev);
        workingDb.auditLogs.unshift(auditLog);

        const resultObj = { movement_id: movId, remaining_stock: avail - quantity };
        workingIdem[item.idempotencyKey] = resultObj;
        syncedCount++;
        setOutbox((prev) =>
          prev.map((m) =>
            m.id === item.id ? { ...m, status: 'SYNCED', result: resultObj, error: null } : m,
          ),
        );
      } else if (item.type === 'TRANSITION_TICKET') {
        const { targetStatus, assignTechId, comment, evidenceNote } = item.payload;
        const tIdx = workingDb.tickets.findIndex((t) => t.id === item.ticketId);
        const ticket = tIdx >= 0 ? workingDb.tickets[tIdx] : null;
        const validNext = ticket ? VALID_TRANSITIONS[ticket.status] || [] : [];

        if (!ticket || !validNext.includes(targetStatus)) {
          blockedTickets.add(item.ticketId);
          conflictCount++;
          setOutbox((prev) =>
            prev.map((m) =>
              m.id === item.id
                ? {
                    ...m,
                    status: 'CONFLICT',
                    error: {
                      code: 'INVALID_TRANSITION',
                      message: `No se puede pasar de ${ticket?.status || 'N/A'} a ${targetStatus} (estado modificado en servidor).`,
                    },
                  }
                : m,
            ),
          );
          continue;
        }

        const oldSnapshot = { status: ticket.status, assignedTechId: ticket.assignedTechId };
        workingDb.tickets[tIdx] = {
          ...ticket,
          status: targetStatus,
          assignedTechId: targetStatus === 'ASSIGNED' ? assignTechId : ticket.assignedTechId,
          closedAt: targetStatus === 'CLOSED' ? nowIso : ticket.closedAt,
          updatedAt: nowIso,
        };

        if (item.mediaFiles?.length) {
          item.mediaFiles.forEach((mf) => {
            workingDb.ticketEvents.push({
              id: uid('ev'),
              tenantId: item.tenantId,
              ticketId: item.ticketId,
              actorUserId: currentUser.id,
              eventType: mf.kind === 'SIGNATURE' ? 'SIGNATURE' : 'PHOTO',
              payload:
                mf.kind === 'SIGNATURE'
                  ? { signer: ticket.clientName, note: evidenceNote || 'Firma digital sincronizada desde S3/R2' }
                  : { file: mf.name, note: 'Foto técnica subida vía Presigned URL a S3/R2' },
              createdAt: nowIso,
            });
          });
        }

        workingDb.ticketEvents.push({
          id: uid('ev'),
          tenantId: item.tenantId,
          ticketId: item.ticketId,
          actorUserId: currentUser.id,
          eventType: 'STATUS_CHANGE',
          payload: {
            from: ticket.status,
            to: targetStatus,
            comment: comment || `Transición offline sincronizada a ${STATUS_META[targetStatus].label}.`,
          },
          createdAt: nowIso,
        });

        workingDb.auditLogs.unshift({
          id: uid('aud'),
          tenantId: item.tenantId,
          actorUserId: currentUser.id,
          actorName: currentUser.fullName,
          impersonatedById: isImpersonating ? session.impersonation.developerId : null,
          impersonatedByName: isImpersonating ? session.impersonation.developerName : null,
          action: 'UPDATE',
          entityTable: 'tickets',
          entityId: ticket.id,
          oldValues: oldSnapshot,
          newValues: { status: targetStatus, idempotencyKey: item.idempotencyKey },
          ipAddress: simulateIp(),
          createdAt: nowIso,
        });

        const resultObj = { status: targetStatus, syncedAt: nowIso };
        workingIdem[item.idempotencyKey] = resultObj;
        syncedCount++;
        setOutbox((prev) =>
          prev.map((m) =>
            m.id === item.id ? { ...m, status: 'SYNCED', result: resultObj, error: null } : m,
          ),
        );
      }
    }

    setDb(workingDb);
    setIdemCache(workingIdem);
    setIsSyncing(false);
    setSyncProgress({ current: 0, total: 0, label: '' });

    if (conflictCount > 0) {
      pushToast(
        `Sincronización parcial: ${syncedCount} OK, ${conflictCount} conflicto(s) 409 requieren atención.`,
        'error',
      );
      setActiveNav('outbox');
    } else if (syncedCount > 0) {
      pushToast(`Outbox sincronizado: ${syncedCount} mutación(es) aplicadas sin duplicados.`);
    }
  };

  const handleToggleOffline = () => {
    if (isOffline) {
      setIsOffline(false);
      pushToast('Conexión restablecida. Iniciando sincronización del Outbox...', 'info');
      setTimeout(() => {
        syncOutbox();
      }, 250);
    } else {
      setIsOffline(true);
      pushToast('Modo Sin Señal (Offline) activado. Las acciones se encolarán en el Outbox local.', 'info');
    }
  };

  const handleLoginSuccess = (user) => {
    setSession({ userId: user.id, impersonation: null });
    setIsOffline(false);
    setActiveNav(user.role === 'SUPERADMIN' ? 'superadmin' : 'dashboard');
    pushToast(`Bienvenido, ${user.fullName}.`);
  };

  const handleLogout = () => {
    setSession(null);
    setIsOffline(false);
    setActiveNav('dashboard');
    pushToast('Sesión cerrada correctamente.', 'info');
  };

  const startImpersonation = (targetTenantId, reason, durationMinutes) => {
    const targetTenant = db.tenants.find((t) => t.id === targetTenantId);
    if (!targetTenant) return;
    const nowIso = new Date().toISOString();
    const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1000).toISOString();
    const sessionId = uid('imp');
    const newSession = {
      id: sessionId,
      developerId: currentUser.id,
      developerName: currentUser.fullName,
      targetTenantId,
      targetTenantName: targetTenant.name,
      reason,
      startedAt: nowIso,
      expiresAt,
      revokedAt: null,
    };

    mutateWithAudit(
      (prev) => ({
        ...prev,
        impersonationSessions: [newSession, ...prev.impersonationSessions],
      }),
      {
        tenantId: targetTenantId,
        action: 'INSERT',
        entityTable: 'impersonation_sessions',
        entityId: sessionId,
        oldValues: null,
        newValues: { developer: currentUser.email, targetTenant: targetTenant.slug, reason, durationMinutes },
      },
    );

    setSession({
      userId: currentUser.id,
      impersonation: {
        sessionId,
        developerId: currentUser.id,
        developerName: currentUser.fullName,
        targetTenantId,
        reason,
        expiresAt,
      },
    });
    setActiveNav('dashboard');
    pushToast(`Impersonación activa sobre ${targetTenant.name} (${durationMinutes} min).`, 'info');
  };

  const navItems = useMemo(() => {
    if (!currentUser) return [];
    if (isSuperAdminConsole) {
      return [
        { id: 'superadmin', label: 'Consola SuperAdmin', icon: Shield },
        { id: 'audit', label: 'Auditoría Global y Respaldos', icon: History },
      ];
    }
    return [
      { id: 'dashboard', label: 'Resumen Operativo', icon: Activity },
      ...(effectiveTenant?.activeModules?.tickets
        ? [{ id: 'tickets', label: 'Tickets y Soporte', icon: Ticket }]
        : []),
      ...(effectiveTenant?.activeModules?.inventory
        ? [{ id: 'inventory', label: 'Inventario y Kardex', icon: Package }]
        : []),
      ...(canUseOfflineMode
        ? [{ id: 'outbox', label: 'Outbox Offline', icon: Inbox, badge: pendingOutboxCount }]
        : []),
      ...(['TENANT_ADMIN', 'SUPERVISOR'].includes(effectiveRole)
        ? [{ id: 'staff', label: 'Personal e Invitaciones', icon: Users }]
        : []),
      { id: 'audit', label: 'Auditoría y Respaldos', icon: History },
    ];
  }, [currentUser, isSuperAdminConsole, effectiveTenant, effectiveRole, canUseOfflineMode, pendingOutboxCount]);

  if (!currentUser) {
    return (
      <div className={theme === 'dark' ? 'sc-dark' : ''}>
        <style>{DARK_THEME_CSS}</style>
        <AuthScreen
          db={db}
          setDb={setDb}
          onLogin={handleLoginSuccess}
          pushToast={pushToast}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <ToastStack toasts={toasts} />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 flex flex-col transition-colors duration-200 ${theme === 'dark' ? 'sc-dark' : ''}`}>
      <style>{DARK_THEME_CSS}</style>
      {isImpersonating && (
        <div className="bg-rose-600 text-white px-4 py-2.5 shadow-md sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm font-semibold">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>
              MODO SOPORTE (IMPERSONACIÓN) —{' '}
              <span className="underline">{effectiveTenant?.name}</span> — Motivo:{' '}
              <span className="font-normal italic">"{session.impersonation.reason}"</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-rose-950/40 px-2.5 py-1 rounded-md text-xs font-mono font-bold">
              <Clock className="w-3.5 h-3.5" />
              {formatTimer(impRemainingSec)}
            </span>
            <button
              onClick={() => revokeImpersonation(false)}
              className="bg-white text-rose-700 hover:bg-rose-50 px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer"
            >
              Revocar / Salir
            </button>
          </div>
        </div>
      )}

      {canUseOfflineMode && isOffline && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-semibold">
          <div className="flex items-center gap-2">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>
              Modo Sin Señal (Offline) activo — Los consumos, fotos/firmas y cierres se encolan en el Outbox local.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveNav('outbox')}
              className="px-2.5 py-1 rounded-md bg-slate-950/15 hover:bg-slate-950/25 text-slate-950 text-xs font-bold cursor-pointer"
            >
              Ver Outbox ({pendingOutboxCount})
            </button>
            <button
              onClick={handleToggleOffline}
              className="px-2.5 py-1 rounded-md bg-slate-950 text-white hover:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              Reconectar y Sincronizar
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-1 min-h-0">
        <aside className="hidden lg:flex lg:flex-col w-64 bg-slate-900 text-slate-100 shrink-0">
          <SidebarContent
            navItems={navItems}
            activeNav={activeNav}
            setActiveNav={setActiveNav}
            currentUser={currentUser}
            effectiveRole={effectiveRole}
            effectiveTenant={effectiveTenant}
            isSuperAdminConsole={isSuperAdminConsole}
            onLogout={handleLogout}
          />
        </aside>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="w-64 bg-slate-900 text-slate-100 flex flex-col shadow-xl">
              <SidebarContent
                navItems={navItems}
                activeNav={activeNav}
                setActiveNav={(id) => {
                  setActiveNav(id);
                  setMobileMenuOpen(false);
                }}
                currentUser={currentUser}
                effectiveRole={effectiveRole}
                effectiveTenant={effectiveTenant}
                isSuperAdminConsole={isSuperAdminConsole}
                onLogout={handleLogout}
              />
            </div>
            <div className="flex-1 bg-slate-900/50" onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}

        <div className="flex-1 flex flex-col min-w-0">
          <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sticky top-0 z-30">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Abrir menú"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                  {navItems.find((n) => n.id === activeNav)?.label || 'SoporteCore SaaS'}
                </h1>
                <p className="text-xs text-slate-500 truncate">
                  {isSuperAdminConsole
                    ? 'Entorno aislado SuperAdmin · Aislamiento RLS Zero-Trust'
                    : `${effectiveTenant?.name} · Plan ${effectiveTenant?.plan?.toUpperCase()}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {canUseOfflineMode && (
                <button
                  onClick={handleToggleOffline}
                  disabled={isSyncing}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                    isOffline
                      ? 'bg-amber-100 text-amber-900 border-amber-400 hover:bg-amber-200'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  }`}
                  title="Alternar Modo Sin Señal (Offline)"
                >
                  {isOffline ? (
                    <WifiOff className="w-3.5 h-3.5 text-amber-700" />
                  ) : (
                    <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                  <span className="hidden sm:inline">
                    {isOffline ? 'Sin Señal (Offline)' : 'En Línea'}
                  </span>
                  {pendingOutboxCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-mono">
                      {pendingOutboxCount}
                    </span>
                  )}
                </button>
              )}
              <button
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
                title={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
                aria-label="Cambiar tema claro u oscuro"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden sm:inline">Claro</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-indigo-600" />
                    <span className="hidden sm:inline">Oscuro</span>
                  </>
                )}
              </button>
              {!isSuperAdminConsole && effectiveTenant && (
                <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
                  <Lock className="w-3 h-3" />
                  RLS: {effectiveTenant.slug}
                </span>
              )}
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
            {activeNav === 'dashboard' && !isSuperAdminConsole && effectiveTenant && (
              <DashboardModule
                db={db}
                tenant={effectiveTenant}
                effectiveRole={effectiveRole}
                onNavigate={setActiveNav}
              />
            )}

            {activeNav === 'tickets' && !isSuperAdminConsole && effectiveTenant?.activeModules?.tickets && (
              <TicketsModule
                db={db}
                tenant={effectiveTenant}
                currentUser={currentUser}
                effectiveRole={effectiveRole}
                isOffline={isOffline && canUseOfflineMode}
                pendingTicketIds={pendingTicketIds}
                projectedStockDeltas={projectedStockDeltas}
                enqueueOfflineMutation={enqueueOfflineMutation}
                mutateWithAudit={mutateWithAudit}
                pushToast={pushToast}
              />
            )}

            {activeNav === 'inventory' && !isSuperAdminConsole && effectiveTenant?.activeModules?.inventory && (
              <InventoryModule
                db={db}
                tenant={effectiveTenant}
                currentUser={currentUser}
                effectiveRole={effectiveRole}
                projectedStockDeltas={projectedStockDeltas}
                mutateWithAudit={mutateWithAudit}
                pushToast={pushToast}
              />
            )}

            {activeNav === 'outbox' && canUseOfflineMode && effectiveTenant && (
              <OutboxModule
                db={db}
                setDb={setDb}
                tenant={effectiveTenant}
                outbox={tenantOutbox}
                setOutbox={setOutbox}
                idemCache={idemCache}
                isOffline={isOffline}
                isSyncing={isSyncing}
                syncProgress={syncProgress}
                onSyncNow={syncOutbox}
                onToggleOffline={handleToggleOffline}
                pushToast={pushToast}
              />
            )}

            {activeNav === 'staff' && !isSuperAdminConsole && effectiveTenant && (
              <StaffModule
                db={db}
                tenant={effectiveTenant}
                mutateWithAudit={mutateWithAudit}
                pushToast={pushToast}
              />
            )}

            {activeNav === 'audit' && (
              <AuditModule
                db={db}
                setDb={setDb}
                tenant={effectiveTenant}
                isSuperAdminConsole={isSuperAdminConsole}
                pushToast={pushToast}
              />
            )}

            {activeNav === 'superadmin' && isSuperAdminConsole && (
              <SuperAdminModule
                db={db}
                mutateWithAudit={mutateWithAudit}
                onStartImpersonation={startImpersonation}
                pushToast={pushToast}
              />
            )}
          </main>
        </div>
      </div>

      <ToastStack toasts={toasts} />
    </div>
  );
}

function SidebarContent({
  navItems,
  activeNav,
  setActiveNav,
  currentUser,
  effectiveRole,
  effectiveTenant,
  isSuperAdminConsole,
  onLogout,
}) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white shadow">
          <Layers className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="font-bold text-sm tracking-tight text-white truncate">SoporteCore SaaS</div>
          <div className="text-[11px] text-slate-400 truncate">
            {isSuperAdminConsole ? 'Consola Global' : effectiveTenant?.name}
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 font-mono">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-3">
        <div className="text-xs">
          <div className="font-semibold text-white truncate">{currentUser.fullName}</div>
          <div className="text-slate-400 truncate">{ROLE_LABELS[effectiveRole] || effectiveRole}</div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

function ToastStack({ toasts }) {
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto px-4 py-3 rounded-xl shadow-lg border text-xs font-semibold flex items-start gap-2.5 ${
            t.type === 'error'
              ? 'bg-rose-50 border-rose-300 text-rose-900'
              : t.type === 'info'
              ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
              : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}
        >
          {t.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          ) : t.type === 'info' ? (
            <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          )}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

function AuthScreen({ db, setDb, onLogin, pushToast, theme, onToggleTheme }) {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('admin@alfa.com');
  const [password, setPassword] = useState('demo');
  const [totp, setTotp] = useState(DEMO_TOTP_CODE);

  const [compName, setCompName] = useState('');
  const [compSlug, setCompSlug] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');

  const [invCode, setInvCode] = useState('ALFA-TECH-2026');
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');

  const quickLogin = (targetEmail) => {
    const user = db.users.find((u) => u.email === targetEmail);
    if (user) onLogin(user);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const user = db.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    );
    if (!user) {
      pushToast('Credenciales inválidas. Usa contraseña "demo" en cuentas de prueba.', 'error');
      return;
    }
    if (!user.isActive) {
      pushToast('Cuenta desactivada por el administrador.', 'error');
      return;
    }
    if (['SUPERADMIN', 'TENANT_ADMIN'].includes(user.role) && totp.trim() !== DEMO_TOTP_CODE) {
      pushToast(`Código 2FA inválido. Código demo: ${DEMO_TOTP_CODE}`, 'error');
      return;
    }
    onLogin(user);
  };

  const handleRegisterCompany = (e) => {
    e.preventDefault();
    const cleanSlug = compSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (!compName.trim() || !cleanSlug || !adminName.trim() || !adminEmail.trim()) {
      pushToast('Completa todos los campos de la empresa y administrador.', 'error');
      return;
    }
    if (db.tenants.some((t) => t.slug === cleanSlug)) {
      pushToast('Ese subdominio/slug ya está en uso.', 'error');
      return;
    }
    if (db.users.some((u) => u.email.toLowerCase() === adminEmail.trim().toLowerCase())) {
      pushToast('Ese correo ya existe en el sistema.', 'error');
      return;
    }

    const nowIso = new Date().toISOString();
    const newTenantId = uid('tenant');
    const newUserId = uid('user');
    const newTenant = {
      id: newTenantId,
      name: compName.trim(),
      slug: cleanSlug,
      plan: 'standard',
      activeModules: { tickets: true, inventory: true, workshop: true },
      isActive: true,
      createdAt: nowIso,
    };
    const newAdmin = {
      id: newUserId,
      tenantId: newTenantId,
      email: adminEmail.trim().toLowerCase(),
      password: 'demo',
      fullName: adminName.trim(),
      role: 'TENANT_ADMIN',
      isVerified: true,
      isActive: true,
      createdAt: nowIso,
    };
    const centralWh = {
      id: uid('wh'),
      tenantId: newTenantId,
      name: `Bodega Central ${compName.trim()}`,
      warehouseType: 'CENTRAL',
      technicianId: null,
    };
    const workshopWh = {
      id: uid('wh'),
      tenantId: newTenantId,
      name: `Taller ${compName.trim()}`,
      warehouseType: 'WORKSHOP',
      technicianId: null,
    };

    setDb((prev) => ({
      ...prev,
      tenants: [...prev.tenants, newTenant],
      users: [...prev.users, newAdmin],
      warehouses: [...prev.warehouses, centralWh, workshopWh],
      auditLogs: [
        {
          id: uid('aud'),
          tenantId: newTenantId,
          actorUserId: newUserId,
          actorName: newAdmin.fullName,
          impersonatedById: null,
          impersonatedByName: null,
          action: 'INSERT',
          entityTable: 'tenants',
          entityId: newTenantId,
          oldValues: null,
          newValues: { name: newTenant.name, slug: cleanSlug },
          ipAddress: simulateIp(),
          createdAt: nowIso,
        },
        ...prev.auditLogs,
      ],
    }));

    pushToast(`Empresa ${newTenant.name} creada con bodega central y taller.`);
    onLogin(newAdmin);
  };

  const handleRegisterStaff = (e) => {
    e.preventDefault();
    const inv = db.invitations.find(
      (i) => i.code.toUpperCase() === invCode.trim().toUpperCase() && !i.used,
    );
    if (!inv) {
      pushToast('Código de invitación inválido o ya utilizado.', 'error');
      return;
    }
    if (!staffName.trim() || !staffEmail.trim()) {
      pushToast('Ingresa nombre completo y correo.', 'error');
      return;
    }

    const nowIso = new Date().toISOString();
    const newUserId = uid('user');
    const newUser = {
      id: newUserId,
      tenantId: inv.tenantId,
      email: staffEmail.trim().toLowerCase(),
      password: 'demo',
      fullName: staffName.trim(),
      role: inv.role,
      isVerified: true,
      isActive: true,
      createdAt: nowIso,
    };

    const techWh =
      inv.role === 'TECHNICIAN'
        ? {
            id: uid('wh'),
            tenantId: inv.tenantId,
            name: `Maletín Móvil — ${staffName.trim()}`,
            warehouseType: 'TECHNICIAN',
            technicianId: newUserId,
          }
        : null;

    setDb((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      warehouses: techWh ? [...prev.warehouses, techWh] : prev.warehouses,
      invitations: prev.invitations.map((i) => (i.id === inv.id ? { ...i, used: true } : i)),
    }));

    pushToast('Cuenta de personal activada con almacén móvil asignado.');
    onLogin(newUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4 relative">
      <button
        onClick={onToggleTheme}
        className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-semibold shadow-lg transition cursor-pointer"
        title={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      >
        {theme === 'dark' ? (
          <>
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>Tema Claro</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-indigo-300" />
            <span>Tema Oscuro</span>
          </>
        )}
      </button>
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="lg:col-span-2 bg-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
              <Shield className="w-3.5 h-3.5" />
              SaaS Multi-Tenant · RLS + Offline-First
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">SoporteCore SaaS</h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Plataforma multiempresa para soporte técnico en campo y taller con inventario multi-almacén (Kardex),
              campos dinámicos JSONB, impersonación auditada y cola Outbox offline.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Accesos Rápidos Demo (2FA: {DEMO_TOTP_CODE})
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => quickLogin('admin@alfa.com')}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-left transition cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">Admin Empresa Alfa</div>
                  <div className="text-[11px] text-slate-400 truncate">admin@alfa.com</div>
                </div>
              </button>
              <button
                onClick={() => quickLogin('tecnico@alfa.com')}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-left transition cursor-pointer"
              >
                <Wrench className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">Técnico Alfa (Modo Offline)</div>
                  <div className="text-[11px] text-slate-400 truncate">tecnico@alfa.com</div>
                </div>
              </button>
              <button
                onClick={() => quickLogin('dev@soportecore.com')}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-indigo-900/60 hover:bg-indigo-800/70 border border-indigo-500/40 text-left transition cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">Desarrollador (SuperAdmin)</div>
                  <div className="text-[11px] text-indigo-200 truncate">dev@soportecore.com</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 p-6 sm:p-8 space-y-6">
          <div className="flex gap-1 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
            {[
              { id: 'login', label: 'Iniciar Sesión' },
              { id: 'register_company', label: 'Registrar Empresa' },
              { id: 'register_staff', label: 'Invitación Personal' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 py-2 px-2 rounded-lg transition cursor-pointer ${
                  tab === t.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Correo electrónico</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contraseña</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Código 2FA (Demo: {DEMO_TOTP_CODE})
                  </label>
                  <input
                    type="text"
                    value={totp}
                    onChange={(e) => setTotp(e.target.value)}
                    placeholder="482910"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow transition cursor-pointer"
              >
                Ingresar al Portal
              </button>
            </form>
          )}

          {tab === 'register_company' && (
            <form onSubmit={handleRegisterCompany} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre de la Empresa</label>
                  <input
                    type="text"
                    value={compName}
                    onChange={(e) => setCompName(e.target.value)}
                    placeholder="Ej. TechFix Global S.A."
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subdominio (slug)</label>
                  <input
                    type="text"
                    value={compSlug}
                    onChange={(e) => setCompSlug(e.target.value)}
                    placeholder="techfix"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre Administrador</label>
                  <input
                    type="text"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    placeholder="Ana Torres"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Correo Corporativo</label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="ana@techfix.com"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer"
              >
                Crear Empresa y Aprovisionar Bodegas
              </button>
            </form>
          )}

          {tab === 'register_staff' && (
            <form onSubmit={handleRegisterStaff} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Código de Invitación (Demo: ALFA-TECH-2026)
                </label>
                <input
                  type="text"
                  value={invCode}
                  onChange={(e) => setInvCode(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono uppercase"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    value={staffName}
                    onChange={(e) => setStaffName(e.target.value)}
                    placeholder="Diego Paredes"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    value={staffEmail}
                    onChange={(e) => setStaffEmail(e.target.value)}
                    placeholder="diego@alfa.com"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition cursor-pointer"
              >
                Activar Cuenta de Personal
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function DashboardModule({ db, tenant, onNavigate }) {
  const tenantTickets = db.tickets.filter((t) => t.tenantId === tenant.id);
  const openCount = tenantTickets.filter((t) => !['RESOLVED', 'CLOSED'].includes(t.status)).length;
  const workshopCount = tenantTickets.filter((t) => t.status === 'IN_WORKSHOP').length;
  const waitingPartCount = tenantTickets.filter((t) => t.status === 'WAITING_PART').length;

  const tenantProducts = db.products.filter((p) => p.tenantId === tenant.id);
  const lowStockCount = tenantProducts.filter((p) => {
    const total = db.inventoryBalances
      .filter((b) => b.tenantId === tenant.id && b.productId === p.id)
      .reduce((acc, b) => acc + b.quantity, 0);
    return total <= p.minStock;
  }).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tickets Activos', value: openCount, icon: Ticket, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Equipos en Taller', value: workshopCount, icon: Wrench, color: 'text-purple-600 bg-purple-50' },
          { label: 'SLA Pausado (Repuesto)', value: waitingPartCount, icon: Clock, color: 'text-amber-600 bg-amber-50' },
          { label: 'Alertas Stock Bajo', value: lowStockCount, icon: AlertTriangle, color: 'text-rose-600 bg-rose-50' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-500">{kpi.label}</div>
                <div className="text-2xl font-extrabold text-slate-900 mt-1">{kpi.value}</div>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${kpi.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Tickets Recientes</h3>
            <button
              onClick={() => onNavigate('tickets')}
              className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              Ver todos →
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {tenantTickets.slice(0, 5).map((t) => (
              <div key={t.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-mono font-bold text-indigo-600">{t.ticketCode}</div>
                  <div className="text-sm font-semibold text-slate-800 truncate">{t.title}</div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${STATUS_META[t.status].color}`}>
                  {STATUS_META[t.status].label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Últimos Movimientos de Kardex</h3>
            <button
              onClick={() => onNavigate('inventory')}
              className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              Ir a Inventario →
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {db.inventoryMovements
              .filter((m) => m.tenantId === tenant.id)
              .slice(0, 5)
              .map((m) => {
                const prod = db.products.find((p) => p.id === m.productId);
                return (
                  <div key={m.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800 truncate">{prod?.name || m.productId}</div>
                      <div className="text-slate-500 truncate">{m.reason || m.movementType}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-mono font-bold text-slate-700 shrink-0">
                      {m.movementType} ({m.quantity})
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}

function TicketsModule({
  db,
  tenant,
  currentUser,
  effectiveRole,
  isOffline,
  pendingTicketIds,
  projectedStockDeltas,
  enqueueOfflineMutation,
  mutateWithAudit,
  pushToast,
}) {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState(null);

  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [customValues, setCustomValues] = useState({});

  const tenantTechs = db.users.filter((u) => u.tenantId === tenant.id && u.role === 'TECHNICIAN');
  const ticketCustomFields = db.customFieldDefinitions.filter(
    (cf) => cf.tenantId === tenant.id && cf.entityType === 'TICKET' && cf.isActive,
  );

  const filteredTickets = useMemo(() => {
    return db.tickets
      .filter((t) => t.tenantId === tenant.id)
      .filter((t) => (statusFilter === 'ALL' ? true : t.status === statusFilter))
      .filter((t) => {
        if (!searchTerm.trim()) return true;
        const q = searchTerm.toLowerCase();
        return (
          t.ticketCode.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.clientName.toLowerCase().includes(q)
        );
      });
  }, [db.tickets, tenant.id, statusFilter, searchTerm]);

  const selectedTicket = db.tickets.find((t) => t.id === selectedTicketId) || null;

  const handleCreateTicket = (e) => {
    e.preventDefault();
    for (const cf of ticketCustomFields) {
      if (cf.isRequired && (customValues[cf.fieldKey] === undefined || customValues[cf.fieldKey] === '')) {
        pushToast(`El campo dinámico "${cf.label}" es obligatorio.`, 'error');
        return;
      }
    }

    const nowIso = new Date().toISOString();
    const tckId = uid('tck');
    const code = `${tenant.slug.toUpperCase()}-${1001 + db.tickets.filter((t) => t.tenantId === tenant.id).length}`;
    const newTicket = {
      id: tckId,
      tenantId: tenant.id,
      ticketCode: code,
      clientName: clientName.trim() || 'Cliente General',
      assignedTechId: null,
      status: 'OPEN',
      priority,
      title: title.trim(),
      description: description.trim(),
      customData: customValues,
      createdAt: nowIso,
      updatedAt: nowIso,
      closedAt: null,
    };

    mutateWithAudit(
      (prev) => ({ ...prev, tickets: [newTicket, ...prev.tickets] }),
      {
        action: 'INSERT',
        entityTable: 'tickets',
        entityId: tckId,
        oldValues: null,
        newValues: { ticketCode: code, title: newTicket.title, customData: customValues },
      },
    );

    setTitle('');
    setClientName('');
    setDescription('');
    setCustomValues({});
    setShowCreate(false);
    pushToast(`Ticket ${code} registrado correctamente.`);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[220px]">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar código, título o cliente..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
          >
            <option value="ALL">Todos los estados</option>
            {TICKET_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Nuevo Ticket
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreateTicket} className="bg-white rounded-xl border border-indigo-200 p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Registrar Nuevo Ticket</h3>
            <button type="button" onClick={() => setShowCreate(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título de la incidencia *"
              required
              className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              {Object.entries(PRIORITY_META).map(([k, v]) => (
                <option key={k} value={k}>
                  Prioridad: {v.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Cliente / Sucursal *"
              required
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción técnica detallada..."
              className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>

          {ticketCustomFields.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <div className="text-[11px] font-bold uppercase text-indigo-700">
                Campos Dinámicos JSONB ({tenant.name})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ticketCustomFields.map((cf) => (
                  <div key={cf.id}>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      {cf.label} {cf.isRequired && <span className="text-rose-500">*</span>}
                    </label>
                    {cf.dataType === 'BOOLEAN' ? (
                      <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={Boolean(customValues[cf.fieldKey])}
                          onChange={(e) =>
                            setCustomValues((prev) => ({ ...prev, [cf.fieldKey]: e.target.checked }))
                          }
                        />
                        Sí / Activo
                      </label>
                    ) : cf.dataType === 'SELECT' ? (
                      <select
                        value={customValues[cf.fieldKey] || ''}
                        onChange={(e) =>
                          setCustomValues((prev) => ({ ...prev, [cf.fieldKey]: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                      >
                        <option value="">Seleccionar...</option>
                        {cf.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={cf.dataType === 'NUMBER' ? 'number' : 'text'}
                        value={customValues[cf.fieldKey] || ''}
                        onChange={(e) =>
                          setCustomValues((prev) => ({ ...prev, [cf.fieldKey]: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              Guardar Ticket
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[11px]">
              <th className="py-3 px-4">Ticket</th>
              <th className="py-3 px-4">Cliente</th>
              <th className="py-3 px-4">Técnico</th>
              <th className="py-3 px-4">Estado / SLA</th>
              <th className="py-3 px-4 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTickets.map((t) => {
              const tech = db.users.find((u) => u.id === t.assignedTechId);
              return (
                <tr key={t.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-indigo-600">{t.ticketCode}</span>
                      {pendingTicketIds?.has(t.id) && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold">
                          <WifiOff className="w-2.5 h-2.5" />
                          Sync pendiente
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-slate-900">{t.title}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">{t.clientName}</td>
                  <td className="py-3.5 px-4 text-slate-600">{tech?.fullName || 'Sin asignar'}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${STATUS_META[t.status].color}`}>
                      {STATUS_META[t.status].label}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedTicketId(t.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      Gestionar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedTicket && (
        <TicketDetailModal
          db={db}
          tenant={tenant}
          ticket={selectedTicket}
          techs={tenantTechs}
          customFields={ticketCustomFields}
          currentUser={currentUser}
          effectiveRole={effectiveRole}
          isOffline={isOffline}
          hasPendingSync={pendingTicketIds?.has(selectedTicket.id)}
          projectedStockDeltas={projectedStockDeltas}
          enqueueOfflineMutation={enqueueOfflineMutation}
          mutateWithAudit={mutateWithAudit}
          pushToast={pushToast}
          onClose={() => setSelectedTicketId(null)}
        />
      )}
    </div>
  );
}

function TicketDetailModal({
  db,
  tenant,
  ticket,
  techs,
  customFields,
  currentUser,
  isOffline,
  hasPendingSync,
  projectedStockDeltas,
  enqueueOfflineMutation,
  mutateWithAudit,
  pushToast,
  onClose,
}) {
  const [targetStatus, setTargetStatus] = useState('');
  const [assignTechId, setAssignTechId] = useState(ticket.assignedTechId || '');
  const [transitionNote, setTransitionNote] = useState('');
  const [offlinePhotoAttached, setOfflinePhotoAttached] = useState(false);
  const [offlineSignatureText, setOfflineSignatureText] = useState('');

  const [partProductId, setPartProductId] = useState('');
  const [partQty, setPartQty] = useState(1);
  const [partSerial, setPartSerial] = useState('');

  const validNextStatuses = VALID_TRANSITIONS[ticket.status] || [];
  const events = db.ticketEvents.filter((e) => e.ticketId === ticket.id);

  const allowedWarehouse = useMemo(() => {
    if (ticket.status === 'IN_TRANSIT') {
      return db.warehouses.find(
        (w) => w.tenantId === tenant.id && w.warehouseType === 'TECHNICIAN' && w.technicianId === ticket.assignedTechId,
      );
    }
    if (ticket.status === 'IN_WORKSHOP') {
      return db.warehouses.find((w) => w.tenantId === tenant.id && w.warehouseType === 'WORKSHOP');
    }
    return null;
  }, [db.warehouses, tenant.id, ticket.status, ticket.assignedTechId]);

  const availableProductsInAllowedWh = useMemo(() => {
    if (!allowedWarehouse) return [];
    return db.inventoryBalances
      .filter((b) => b.warehouseId === allowedWarehouse.id)
      .map((b) => {
        const delta = projectedStockDeltas?.[`${b.warehouseId}::${b.productId}`] || 0;
        const projectedQty = Math.max(0, b.quantity + delta);
        return {
          balance: { ...b, projectedQty, delta },
          product: db.products.find((p) => p.id === b.productId),
        };
      })
      .filter((x) => x.product && x.balance.projectedQty > 0);
  }, [allowedWarehouse, db.inventoryBalances, db.products, projectedStockDeltas]);

  const selectedProductObj = db.products.find((p) => p.id === partProductId);

  const handleTransition = () => {
    if (!targetStatus) {
      pushToast('Selecciona el siguiente estado válido.', 'error');
      return;
    }
    if (targetStatus === 'ASSIGNED' && !assignTechId) {
      pushToast('Debes asignar un técnico para pasar el ticket a ASSIGNED.', 'error');
      return;
    }

    if (targetStatus === 'RESOLVED') {
      const hasExistingEvidence = events.some((e) => ['PHOTO', 'SIGNATURE'].includes(e.eventType));
      const hasNewEvidence = offlinePhotoAttached || offlineSignatureText.trim().length > 0;
      if (!hasExistingEvidence && !hasNewEvidence) {
        pushToast('Para pasar a RESOLVED adjunta al menos una foto o firma digital del cliente.', 'error');
        return;
      }
    }

    if (isOffline) {
      const mediaFiles = [];
      if (offlinePhotoAttached) {
        mediaFiles.push({
          id: uid('media'),
          kind: 'PHOTO',
          name: `evidencia_${ticket.ticketCode}_${Date.now().toString().slice(-4)}.webp`,
          sizeKb: 215,
          uploaded: false,
        });
      }
      if (offlineSignatureText.trim()) {
        mediaFiles.push({
          id: uid('media'),
          kind: 'SIGNATURE',
          name: `firma_${ticket.ticketCode}.png`,
          sizeKb: 48,
          uploaded: false,
        });
      }

      const queued = enqueueOfflineMutation({
        type: 'TRANSITION_TICKET',
        ticketId: ticket.id,
        ticketCode: ticket.ticketCode,
        method: 'PATCH',
        endpoint: `/api/v1/tickets/${ticket.ticketCode}/transition`,
        payload: {
          targetStatus,
          assignTechId: targetStatus === 'ASSIGNED' ? assignTechId : null,
          comment: transitionNote.trim(),
          evidenceNote: offlineSignatureText.trim()
            ? `Firmado por: ${offlineSignatureText.trim()}`
            : null,
        },
        mediaFiles,
      });

      setTargetStatus('');
      setTransitionNote('');
      setOfflinePhotoAttached(false);
      setOfflineSignatureText('');
      pushToast(
        mediaFiles.length
          ? `Transición encolada en WAITING_MEDIA (S3/R2). Key: ${queued.idempotencyKey.slice(0, 8)}...`
          : `Transición encolada en Outbox (PENDING). Key: ${queued.idempotencyKey.slice(0, 8)}...`,
        'info',
      );
      return;
    }

    const nowIso = new Date().toISOString();
    const newEvents = [];
    if (offlinePhotoAttached) {
      newEvents.push({
        id: uid('ev'),
        tenantId: tenant.id,
        ticketId: ticket.id,
        actorUserId: currentUser.id,
        eventType: 'PHOTO',
        payload: { file: `evidencia_${ticket.ticketCode}.webp`, note: 'Evidencia fotográfica subida a S3/R2' },
        createdAt: nowIso,
      });
    }
    if (offlineSignatureText.trim()) {
      newEvents.push({
        id: uid('ev'),
        tenantId: tenant.id,
        ticketId: ticket.id,
        actorUserId: currentUser.id,
        eventType: 'SIGNATURE',
        payload: { signer: offlineSignatureText.trim(), note: 'Conformidad firmada digitalmente' },
        createdAt: nowIso,
      });
    }
    newEvents.push({
      id: uid('ev'),
      tenantId: tenant.id,
      ticketId: ticket.id,
      actorUserId: currentUser.id,
      eventType: 'STATUS_CHANGE',
      payload: {
        from: ticket.status,
        to: targetStatus,
        comment: transitionNote.trim() || `Cambio a ${STATUS_META[targetStatus].label}`,
      },
      createdAt: nowIso,
    });

    mutateWithAudit(
      (prev) => ({
        ...prev,
        tickets: prev.tickets.map((t) =>
          t.id === ticket.id
            ? {
                ...t,
                status: targetStatus,
                assignedTechId: targetStatus === 'ASSIGNED' ? assignTechId : t.assignedTechId,
                closedAt: targetStatus === 'CLOSED' ? nowIso : t.closedAt,
                updatedAt: nowIso,
              }
            : t,
        ),
        ticketEvents: [...prev.ticketEvents, ...newEvents],
      }),
      {
        action: 'UPDATE',
        entityTable: 'tickets',
        entityId: ticket.id,
        oldValues: { status: ticket.status },
        newValues: { status: targetStatus },
      },
    );

    setTargetStatus('');
    setTransitionNote('');
    setOfflinePhotoAttached(false);
    setOfflineSignatureText('');
    pushToast(`Ticket actualizado a ${STATUS_META[targetStatus].label}.`);
  };

  const handleConsumePart = (e) => {
    e.preventDefault();
    if (!allowedWarehouse || !selectedProductObj) return;
    const qty = Number(partQty);
    if (qty <= 0) return;

    const bal = db.inventoryBalances.find(
      (b) => b.warehouseId === allowedWarehouse.id && b.productId === selectedProductObj.id,
    );
    const delta = projectedStockDeltas?.[`${allowedWarehouse.id}::${selectedProductObj.id}`] || 0;
    const effectiveAvail = (bal?.quantity || 0) + delta;

    if (!bal || effectiveAvail < qty) {
      pushToast('Stock insuficiente en el almacén permitido.', 'error');
      return;
    }

    if (selectedProductObj.trackSerial) {
      if (!partSerial.trim()) {
        pushToast('Este producto requiere número de serie obligatorio.', 'error');
        return;
      }
      if (qty !== 1) {
        pushToast('Para productos seriados, consume de 1 unidad por serial.', 'error');
        return;
      }
      if (!isOffline) {
        const serialExists = db.inventoryMovements.some(
          (m) =>
            m.tenantId === tenant.id &&
            m.movementType === 'TICKET_CONSUMPTION' &&
            m.serialNumber &&
            m.serialNumber.toLowerCase() === partSerial.trim().toLowerCase(),
        );
        if (serialExists) {
          pushToast(`El serial "${partSerial.trim()}" ya fue consumido en otro ticket.`, 'error');
          return;
        }
      }
    }

    if (isOffline) {
      const queued = enqueueOfflineMutation({
        type: 'CONSUME_PART',
        ticketId: ticket.id,
        ticketCode: ticket.ticketCode,
        method: 'POST',
        endpoint: `/api/v1/tickets/${ticket.ticketCode}/parts`,
        payload: {
          warehouseId: allowedWarehouse.id,
          warehouseName: allowedWarehouse.name,
          productId: selectedProductObj.id,
          productName: selectedProductObj.name,
          quantity: qty,
          serialNumber: selectedProductObj.trackSerial ? partSerial.trim() : null,
        },
        mediaFiles: [],
      });
      setPartProductId('');
      setPartQty(1);
      setPartSerial('');
      pushToast(
        `Consumo proyectado localmente y encolado en Outbox (Key: ${queued.idempotencyKey.slice(0, 8)}...).`,
        'info',
      );
      return;
    }

    const nowIso = new Date().toISOString();
    const movId = uid('mov');
    const newMov = {
      id: movId,
      tenantId: tenant.id,
      productId: selectedProductObj.id,
      fromWarehouseId: allowedWarehouse.id,
      toWarehouseId: null,
      ticketId: ticket.id,
      movementType: 'TICKET_CONSUMPTION',
      quantity: qty,
      serialNumber: selectedProductObj.trackSerial ? partSerial.trim() : null,
      reason: `Consumo en ${ticket.ticketCode}`,
      performedBy: currentUser.id,
      createdAt: nowIso,
    };

    mutateWithAudit(
      (prev) => ({
        ...prev,
        inventoryBalances: prev.inventoryBalances.map((b) =>
          b.warehouseId === allowedWarehouse.id && b.productId === selectedProductObj.id
            ? { ...b, quantity: b.quantity - qty, updatedAt: nowIso }
            : b,
        ),
        inventoryMovements: [newMov, ...prev.inventoryMovements],
        ticketEvents: [
          ...prev.ticketEvents,
          {
            id: uid('ev'),
            tenantId: tenant.id,
            ticketId: ticket.id,
            actorUserId: currentUser.id,
            eventType: 'PART_USED',
            payload: {
              productName: selectedProductObj.name,
              warehouseName: allowedWarehouse.name,
              quantity: qty,
              serialNumber: newMov.serialNumber,
            },
            createdAt: nowIso,
          },
        ],
      }),
      {
        action: 'INSERT',
        entityTable: 'inventory_movements',
        entityId: movId,
        oldValues: { warehouse: allowedWarehouse.name, stockBefore: bal.quantity },
        newValues: { ...newMov, stockAfter: bal.quantity - qty },
      },
    );

    setPartProductId('');
    setPartQty(1);
    setPartSerial('');
    pushToast('Repuesto descontado del Kardex y vinculado al ticket.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <span className="font-mono text-xs font-bold text-indigo-600">{ticket.ticketCode}</span>
            <h3 className="font-bold text-slate-900 text-base">{ticket.title}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${STATUS_META[ticket.status].color}`}>
              Estado: {STATUS_META[ticket.status].label}
            </span>
            {hasPendingSync && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                <WifiOff className="w-3 h-3" />
                Sync pendiente en Outbox
              </span>
            )}
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${STATUS_META[ticket.status].slaColor}`}>
              <Clock className="w-3 h-3" />
              {STATUS_META[ticket.status].sla}
            </span>
          </div>

          <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
            {ticket.description || 'Sin descripción adicional.'}
          </p>

          {customFields.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {customFields.map((cf) => (
                <div key={cf.id} className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <div className="text-[10px] font-bold uppercase text-slate-400">{cf.label}</div>
                  <div className="text-xs font-semibold text-slate-800 mt-0.5">
                    {typeof ticket.customData?.[cf.fieldKey] === 'boolean'
                      ? ticket.customData[cf.fieldKey]
                        ? 'Sí'
                        : 'No'
                      : ticket.customData?.[cf.fieldKey] || '—'}
                  </div>
                </div>
              ))}
            </div>
          )}

          {validNextStatuses.length > 0 && (
            <div className="p-4 rounded-xl border border-slate-200 space-y-3 bg-slate-50/70">
              <div className="text-xs font-bold text-slate-800">Avanzar Estado (Máquina de Estados)</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <select
                  value={targetStatus}
                  onChange={(e) => setTargetStatus(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="">Seleccionar siguiente estado...</option>
                  {validNextStatuses.map((st) => (
                    <option key={st} value={st}>
                      → {STATUS_META[st].label} ({st})
                    </option>
                  ))}
                </select>
                {targetStatus === 'ASSIGNED' && (
                  <select
                    value={assignTechId}
                    onChange={(e) => setAssignTechId(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    <option value="">Asignar técnico...</option>
                    {techs.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.fullName}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <input
                type="text"
                value={transitionNote}
                onChange={(e) => setTransitionNote(e.target.value)}
                placeholder="Nota técnica del cambio de estado (opcional)..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              {targetStatus === 'RESOLVED' && (
                <div className="p-3 rounded-lg bg-indigo-50/70 border border-indigo-200 space-y-2">
                  <div className="text-[11px] font-bold text-indigo-800 uppercase">
                    Evidencias requeridas para cierre (RESOLVED)
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setOfflinePhotoAttached((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        offlinePhotoAttached
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      {offlinePhotoAttached ? 'Foto adjuntada (215 KB)' : 'Adjuntar Foto'}
                    </button>
                    <input
                      type="text"
                      value={offlineSignatureText}
                      onChange={(e) => setOfflineSignatureText(e.target.value)}
                      placeholder="Nombre / Firma digital del cliente..."
                      className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                    />
                  </div>
                </div>
              )}
              <button
                onClick={handleTransition}
                className={`px-4 py-2 rounded-lg text-white text-xs font-semibold cursor-pointer ${
                  isOffline ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {isOffline ? 'Encolar Transición en Outbox (Offline)' : 'Ejecutar Transición'}
              </button>
            </div>
          )}

          {allowedWarehouse && (
            <form onSubmit={handleConsumePart} className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-purple-900">
                  Consumir Repuesto desde: {allowedWarehouse.name}
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                  {allowedWarehouse.warehouseType}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <select
                  value={partProductId}
                  onChange={(e) => setPartProductId(e.target.value)}
                  required
                  className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="">Seleccionar repuesto con stock...</option>
                  {availableProductsInAllowedWh.map(({ balance, product }) => (
                    <option key={product.id} value={product.id}>
                      {product.name} (Disp: {balance.projectedQty}
                      {balance.delta < 0 ? ` · ${balance.delta} pend. sync` : ''})
                      {product.trackSerial ? ' [Serial]' : ''}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  value={partQty}
                  onChange={(e) => setPartQty(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
                {selectedProductObj?.trackSerial && (
                  <input
                    type="text"
                    value={partSerial}
                    onChange={(e) => setPartSerial(e.target.value)}
                    placeholder="Serial (ej. SN-9941)"
                    required
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono bg-white"
                  />
                )}
              </div>
              <button
                type="submit"
                className={`px-3.5 py-2 rounded-lg text-white text-xs font-semibold cursor-pointer ${
                  isOffline ? 'bg-amber-600 hover:bg-amber-700' : 'bg-purple-600 hover:bg-purple-700'
                }`}
              >
                {isOffline ? 'Encolar Consumo en Outbox (Offline)' : 'Descontar y Vincular al Ticket'}
              </button>
            </form>
          )}

          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-800">Bitácora de Eventos ({events.length})</div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {events.map((ev) => (
                <div key={ev.id} className="p-2.5 rounded-lg border border-slate-200 bg-white text-xs flex justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 mr-2">
                      {ev.eventType}
                    </span>
                    <span className="text-slate-700">
                      {ev.eventType === 'PART_USED'
                        ? `${ev.payload.quantity}× ${ev.payload.productName} (${ev.payload.warehouseName})${ev.payload.serialNumber ? ` · SN: ${ev.payload.serialNumber}` : ''}`
                        : ev.payload.comment || ev.payload.note || JSON.stringify(ev.payload)}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">{formatDate(ev.createdAt)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InventoryModule({
  db,
  tenant,
  currentUser,
  projectedStockDeltas,
  mutateWithAudit,
  pushToast,
}) {
  const [subTab, setSubTab] = useState('balances');
  const [movType, setMovType] = useState('TRANSFER');
  const [fromWh, setFromWh] = useState('');
  const [toWh, setToWh] = useState('');
  const [prodId, setProdId] = useState('');
  const [qty, setQty] = useState(1);
  const [reason, setReason] = useState('');

  const tenantWarehouses = db.warehouses.filter((w) => w.tenantId === tenant.id);
  const tenantProducts = db.products.filter((p) => p.tenantId === tenant.id);
  const tenantMovements = db.inventoryMovements.filter((m) => m.tenantId === tenant.id);

  const getBalance = (warehouseId, productId) => {
    const b = db.inventoryBalances.find(
      (x) => x.warehouseId === warehouseId && x.productId === productId,
    );
    return b ? b.quantity : 0;
  };

  const handleMovement = (e) => {
    e.preventDefault();
    const amount = Number(qty);
    if (!prodId || amount <= 0) {
      pushToast('Selecciona producto y cantidad válida.', 'error');
      return;
    }

    if (movType === 'TRANSFER' || movType === 'RETURN') {
      if (!fromWh || !toWh || fromWh === toWh) {
        pushToast('Selecciona almacenes de origen y destino distintos.', 'error');
        return;
      }
      if (getBalance(fromWh, prodId) < amount) {
        pushToast('Stock insuficiente en almacén de origen.', 'error');
        return;
      }
    } else if (movType === 'PURCHASE' && !toWh) {
      pushToast('Selecciona almacén de destino para la compra.', 'error');
      return;
    }

    const nowIso = new Date().toISOString();
    const movId = uid('mov');
    const newMov = {
      id: movId,
      tenantId: tenant.id,
      productId: prodId,
      fromWarehouseId: movType === 'PURCHASE' ? null : fromWh,
      toWarehouseId: toWh,
      ticketId: null,
      movementType: movType,
      quantity: amount,
      serialNumber: null,
      reason: reason.trim() || `${movType} manual`,
      performedBy: currentUser.id,
      createdAt: nowIso,
    };

    mutateWithAudit(
      (prev) => {
        const balances = [...prev.inventoryBalances];
        if (newMov.fromWarehouseId) {
          const idx = balances.findIndex(
            (b) => b.warehouseId === newMov.fromWarehouseId && b.productId === prodId,
          );
          if (idx >= 0) balances[idx] = { ...balances[idx], quantity: balances[idx].quantity - amount, updatedAt: nowIso };
        }
        if (newMov.toWarehouseId) {
          const idx = balances.findIndex(
            (b) => b.warehouseId === newMov.toWarehouseId && b.productId === prodId,
          );
          if (idx >= 0) {
            balances[idx] = { ...balances[idx], quantity: balances[idx].quantity + amount, updatedAt: nowIso };
          } else {
            balances.push({ tenantId: tenant.id, warehouseId: newMov.toWarehouseId, productId: prodId, quantity: amount, updatedAt: nowIso });
          }
        }
        return {
          ...prev,
          inventoryBalances: balances,
          inventoryMovements: [newMov, ...prev.inventoryMovements],
        };
      },
      {
        action: 'INSERT',
        entityTable: 'inventory_movements',
        entityId: movId,
        oldValues: null,
        newValues: newMov,
      },
    );

    setReason('');
    setQty(1);
    pushToast('Movimiento registrado en Kardex y saldos actualizados.');
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleMovement} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <ArrowRightLeft className="w-4 h-4 text-indigo-600" />
          Registrar Movimiento de Inventario (Kardex Inmutable)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <select value={movType} onChange={(e) => setMovType(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white">
            <option value="TRANSFER">Traspaso (TRANSFER)</option>
            <option value="RETURN">Devolución (RETURN)</option>
            <option value="PURCHASE">Compra (PURCHASE)</option>
          </select>
          <select value={prodId} onChange={(e) => setProdId(e.target.value)} required className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white">
            <option value="">Producto...</option>
            {tenantProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sku})
              </option>
            ))}
          </select>
          {movType !== 'PURCHASE' && (
            <select value={fromWh} onChange={(e) => setFromWh(e.target.value)} required className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white">
              <option value="">Desde almacén...</option>
              {tenantWarehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </select>
          )}
          <select value={toWh} onChange={(e) => setToWh(e.target.value)} required className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white">
            <option value="">Hacia almacén...</option>
            {tenantWarehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Motivo o factura de referencia..."
            className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-slate-300 text-xs"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
          >
            Ejecutar Movimiento
          </button>
        </div>
      </form>

      <div className="flex gap-2">
        <button
          onClick={() => setSubTab('balances')}
          className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
            subTab === 'balances' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
          }`}
        >
          Saldos por Almacén ({tenantWarehouses.length})
        </button>
        <button
          onClick={() => setSubTab('kardex')}
          className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
            subTab === 'kardex' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
          }`}
        >
          Historial Kardex ({tenantMovements.length})
        </button>
      </div>

      {subTab === 'balances' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {tenantWarehouses.map((wh) => (
            <div key={wh.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="font-bold text-xs text-slate-900">{wh.name}</div>
                <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-mono font-bold">
                  {wh.warehouseType}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {tenantProducts.map((prod) => {
                  const currentQty = getBalance(wh.id, prod.id);
                  const delta = projectedStockDeltas?.[`${wh.id}::${prod.id}`] || 0;
                  const projected = Math.max(0, currentQty + delta);
                  const isLow = projected > 0 && projected <= prod.minStock;
                  return (
                    <div key={prod.id} className="px-4 py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-slate-800">{prod.name}</div>
                        <div className="text-slate-400 font-mono">
                          {prod.sku} {prod.trackSerial ? '· Seriado' : ''} · Mín: {prod.minStock}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {delta < 0 && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold">
                            <WifiOff className="w-2.5 h-2.5" /> {delta} pend. sync
                          </span>
                        )}
                        {isLow && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                            <AlertTriangle className="w-3 h-3" /> Bajo
                          </span>
                        )}
                        <span
                          className={`font-mono font-bold text-sm px-2.5 py-0.5 rounded-md ${
                            projected === 0
                              ? 'bg-slate-100 text-slate-400'
                              : isLow
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-emerald-50 text-emerald-800'
                          }`}
                        >
                          {projected}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                <th className="py-3 px-4">Fecha</th>
                <th className="py-3 px-4">Tipo</th>
                <th className="py-3 px-4">Producto</th>
                <th className="py-3 px-4">Cantidad / Serial</th>
                <th className="py-3 px-4">Referencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tenantMovements.map((m) => {
                const prod = db.products.find((p) => p.id === m.productId);
                return (
                  <tr key={m.id}>
                    <td className="py-2.5 px-4 text-slate-500">{formatDate(m.createdAt)}</td>
                    <td className="py-2.5 px-4 font-mono font-bold text-indigo-700">{m.movementType}</td>
                    <td className="py-2.5 px-4 font-semibold text-slate-800">{prod?.name}</td>
                    <td className="py-2.5 px-4 font-mono">
                      {m.quantity} {m.serialNumber ? `· ${m.serialNumber}` : ''}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600">{m.reason}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function OutboxModule({
  setDb,
  tenant,
  outbox,
  setOutbox,
  idemCache,
  isOffline,
  isSyncing,
  syncProgress,
  onSyncNow,
  onToggleOffline,
  pushToast,
}) {
  const [editSerialId, setEditSerialId] = useState(null);
  const [newSerialValue, setNewSerialValue] = useState('');

  const groupedByTicket = useMemo(() => {
    const groups = {};
    outbox.forEach((m) => {
      const key = m.ticketCode || m.ticketId;
      if (!groups[key]) groups[key] = [];
      groups[key].push(m);
    });
    return Object.entries(groups);
  }, [outbox]);

  const statusBadge = {
    WAITING_MEDIA: 'bg-purple-100 text-purple-800 border-purple-200',
    PENDING: 'bg-amber-100 text-amber-900 border-amber-300',
    IN_FLIGHT: 'bg-blue-100 text-blue-800 border-blue-200',
    CONFLICT: 'bg-rose-100 text-rose-800 border-rose-300',
    SYNCED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  };

  const handleSimulateServerConflict = () => {
    const firstPending = outbox.find((m) => ['PENDING', 'WAITING_MEDIA'].includes(m.status));
    if (!firstPending) {
      pushToast('Encola primero un consumo o transición en Modo Offline para simular un conflicto.', 'error');
      return;
    }

    if (firstPending.type === 'CONSUME_PART') {
      const { warehouseId, productId } = firstPending.payload;
      setDb((prev) => ({
        ...prev,
        inventoryBalances: prev.inventoryBalances.map((b) =>
          b.warehouseId === warehouseId && b.productId === productId ? { ...b, quantity: 0 } : b,
        ),
      }));
      pushToast(
        `Conflicto simulado: stock de ${firstPending.payload.productName} bajó a 0 en el servidor. Al reconectar verás 409 INSUFFICIENT_STOCK.`,
        'info',
      );
    } else {
      setDb((prev) => ({
        ...prev,
        tickets: prev.tickets.map((t) =>
          t.id === firstPending.ticketId ? { ...t, status: 'CLOSED' } : t,
        ),
      }));
      pushToast(
        `Conflicto simulado: el ticket ${firstPending.ticketCode} fue cerrado en el servidor. Al reconectar verás 409 INVALID_TRANSITION.`,
        'info',
      );
    }
  };

  const handleTestDuplicateRetry = (item) => {
    const cached = idemCache[item.idempotencyKey];
    if (cached) {
      pushToast(
        `Redis Idempotency HIT: misma clave ${item.idempotencyKey.slice(0, 8)}... devolvió movement_id=${cached.movement_id || 'OK'} sin descontar stock dos veces.`,
        'success',
      );
    }
  };

  const handleRestockAndRetry = (item) => {
    const { warehouseId, productId, quantity } = item.payload;
    setDb((prev) => ({
      ...prev,
      inventoryBalances: prev.inventoryBalances.map((b) =>
        b.warehouseId === warehouseId && b.productId === productId
          ? { ...b, quantity: b.quantity + Number(quantity) }
          : b,
      ),
    }));
    setOutbox((prev) =>
      prev.map((m) => (m.id === item.id ? { ...m, status: 'PENDING', error: null } : m)),
    );
    pushToast('Stock repuesto en servidor. Pulsa "Sincronizar Outbox ahora" para reintentar.', 'info');
  };

  const handleFixSerialAndRetry = (item) => {
    if (!newSerialValue.trim()) {
      pushToast('Ingresa un número de serie válido.', 'error');
      return;
    }
    const freshKey = uuidv4();
    setOutbox((prev) =>
      prev.map((m) =>
        m.id === item.id
          ? {
              ...m,
              idempotencyKey: freshKey,
              status: 'PENDING',
              error: null,
              payload: { ...m.payload, serialNumber: newSerialValue.trim() },
            }
          : m,
      ),
    );
    setEditSerialId(null);
    setNewSerialValue('');
    pushToast(`Serial corregido y nueva Idempotency-Key (${freshKey.slice(0, 8)}...) generada.`, 'info');
  };

  const handleDiscardConflict = (item) => {
    setOutbox((prev) => prev.filter((m) => m.id !== item.id));
    pushToast('Mutación descartada. Estado local sincronizado con el servidor.', 'info');
  };

  const handleClearSynced = () => {
    setOutbox((prev) => prev.filter((m) => m.status !== 'SYNCED'));
    pushToast('Historial de mutaciones sincronizadas limpiado.', 'info');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <Inbox className="w-5 h-5 text-indigo-600" />
            Cola Local Outbox (FIFO por Ticket) — {tenant.name}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Cada mutación offline guarda una <code className="font-mono">Idempotency-Key</code> (UUID v4). Las fotos y
            firmas se suben primero a S3/R2 vía Presigned URL antes de liberar el cierre.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSimulateServerConflict}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-semibold cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            Simular conflicto en servidor
          </button>
          <button
            onClick={isOffline ? onToggleOffline : onSyncNow}
            disabled={isSyncing}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            {isOffline ? 'Reconectar y Sincronizar' : 'Sincronizar Outbox ahora'}
          </button>
          {outbox.some((m) => m.status === 'SYNCED') && (
            <button
              onClick={handleClearSynced}
              className="px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold cursor-pointer"
            >
              Limpiar Synced
            </button>
          )}
        </div>
      </div>

      {isSyncing && (
        <div className="bg-indigo-950 text-white rounded-xl p-4 space-y-2 shadow-md">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-2">
              <UploadCloud className="w-4 h-4 text-indigo-400 animate-bounce" />
              {syncProgress.label || 'Sincronizando Outbox...'}
            </span>
            <span className="font-mono">
              {syncProgress.current} / {syncProgress.total}
            </span>
          </div>
          <div className="w-full h-2 bg-indigo-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-400 transition-all duration-300"
              style={{
                width: `${syncProgress.total ? (syncProgress.current / syncProgress.total) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      )}

      {groupedByTicket.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-10 text-center space-y-2">
          <Wifi className="w-8 h-8 text-slate-300 mx-auto" />
          <div className="text-sm font-bold text-slate-700">Outbox local vacío</div>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Activa el interruptor <strong>"Sin Señal (Offline)"</strong> en la barra superior, ve a un ticket en{' '}
            <strong>Tickets y Soporte</strong> y consume un repuesto o resuelve el ticket para ver la cola en acción.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {groupedByTicket.map(([ticketCode, items]) => (
            <div key={ticketCode} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-indigo-700">
                  Ticket {ticketCode} — Cola FIFO ({items.length})
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {items.map((item) => (
                  <div key={item.id} className="p-4 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${statusBadge[item.status]}`}>
                            {item.status}
                          </span>
                          <span className="font-mono text-xs font-bold text-slate-800">
                            {item.method} {item.endpoint}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-500">
                          Idempotency-Key: <span className="text-slate-700">{item.idempotencyKey}</span>
                        </div>
                        <div className="text-xs text-slate-700">
                          {item.type === 'CONSUME_PART' ? (
                            <>
                              Consumo de <strong>{item.payload.quantity}× {item.payload.productName}</strong> desde{' '}
                              <em>{item.payload.warehouseName}</em>
                              {item.payload.serialNumber && ` (SN: ${item.payload.serialNumber})`}
                            </>
                          ) : (
                            <>
                              Transición a <strong>{STATUS_META[item.payload.targetStatus]?.label}</strong>
                              {item.payload.comment && ` — "${item.payload.comment}"`}
                            </>
                          )}
                        </div>
                        {item.mediaFiles?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.mediaFiles.map((mf) => (
                              <span
                                key={mf.id}
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold border ${
                                  mf.uploaded
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-purple-50 text-purple-700 border-purple-200'
                                }`}
                              >
                                <UploadCloud className="w-3 h-3" />
                                {mf.name} ({mf.sizeKb} KB) · {mf.uploaded ? 'En S3/R2' : 'Pendiente S3/R2'}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {item.status === 'SYNCED' && (
                          <button
                            onClick={() => handleTestDuplicateRetry(item)}
                            className="px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-semibold cursor-pointer"
                          >
                            Probar reintento duplicado
                          </button>
                        )}
                      </div>
                    </div>

                    {item.status === 'CONFLICT' && item.error && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-2.5">
                        <div className="flex items-start gap-2 text-xs text-rose-900">
                          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          <div>
                            <div className="font-bold">409 Conflict — {item.error.code}</div>
                            <div>{item.error.message}</div>
                          </div>
                        </div>

                        {editSerialId === item.id ? (
                          <div className="flex flex-wrap gap-2">
                            <input
                              type="text"
                              value={newSerialValue}
                              onChange={(e) => setNewSerialValue(e.target.value)}
                              placeholder="Nuevo número de serie..."
                              className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-rose-300 bg-white text-xs font-mono"
                            />
                            <button
                              onClick={() => handleFixSerialAndRetry(item)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                            >
                              Guardar y generar nueva Key
                            </button>
                            <button
                              onClick={() => setEditSerialId(null)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                            >
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {item.error.code === 'INSUFFICIENT_STOCK' && (
                              <button
                                onClick={() => handleRestockAndRetry(item)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                              >
                                Reponer stock y Reintentar
                              </button>
                            )}
                            {item.error.code === 'SERIAL_ALREADY_USED' && (
                              <button
                                onClick={() => {
                                  setEditSerialId(item.id);
                                  setNewSerialValue('');
                                }}
                                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                              >
                                Corregir Serial y Reintentar
                              </button>
                            )}
                            <button
                              onClick={() => handleDiscardConflict(item)}
                              className="px-3 py-1.5 rounded-lg border border-rose-300 bg-white hover:bg-rose-100 text-rose-800 text-xs font-semibold cursor-pointer"
                            >
                              Descartar y sincronizar con servidor
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StaffModule({ db, tenant, mutateWithAudit, pushToast }) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('TECHNICIAN');

  const tenantUsers = db.users.filter((u) => u.tenantId === tenant.id);
  const tenantInvites = db.invitations.filter((i) => i.tenantId === tenant.id);

  const handleCreateInvite = (e) => {
    e.preventDefault();
    const code = `${tenant.slug.toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}-2026`;
    const newInv = {
      id: uid('inv'),
      tenantId: tenant.id,
      code,
      email: inviteEmail.trim().toLowerCase(),
      role: inviteRole,
      used: false,
      createdAt: new Date().toISOString(),
    };
    mutateWithAudit(
      (prev) => ({ ...prev, invitations: [newInv, ...prev.invitations] }),
      {
        action: 'INSERT',
        entityTable: 'invitations',
        entityId: newInv.id,
        oldValues: null,
        newValues: { email: newInv.email, role: newInv.role, code },
      },
    );
    setInviteEmail('');
    pushToast(`Invitación creada: código ${code}`);
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleCreateInvite} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-bold text-slate-700 mb-1">Correo del nuevo personal</label>
          <input
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="tecnico2@empresa.com"
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Rol asignado</label>
          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
          >
            <option value="TECHNICIAN">Técnico de Campo</option>
            <option value="SUPERVISOR">Supervisor</option>
            <option value="TENANT_ADMIN">Admin Empresa</option>
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          Generar Código de Invitación
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
          <h3 className="font-bold text-xs uppercase text-slate-500">Personal Activo ({tenantUsers.length})</h3>
          <div className="divide-y divide-slate-100">
            {tenantUsers.map((u) => (
              <div key={u.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{u.fullName}</div>
                  <div className="text-slate-500">{u.email}</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">
                  {ROLE_LABELS[u.role]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
          <h3 className="font-bold text-xs uppercase text-slate-500">Invitaciones ({tenantInvites.length})</h3>
          <div className="divide-y divide-slate-100">
            {tenantInvites.map((inv) => (
              <div key={inv.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-mono font-bold text-indigo-700">{inv.code}</div>
                  <div className="text-slate-500">{inv.email} · {ROLE_LABELS[inv.role]}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${inv.used ? 'bg-slate-100 text-slate-500' : 'bg-emerald-100 text-emerald-800'}`}>
                  {inv.used ? 'Usada' : 'Disponible'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditModule({ db, setDb, tenant, isSuperAdminConsole, pushToast }) {
  const [tableFilter, setTableFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState(null);

  const logs = useMemo(() => {
    return db.auditLogs
      .filter((l) => (isSuperAdminConsole ? true : l.tenantId === tenant?.id))
      .filter((l) => (tableFilter === 'ALL' ? true : l.entityTable === tableFilter));
  }, [db.auditLogs, isSuperAdminConsole, tenant?.id, tableFilter]);

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `soportecore_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Respaldo JSON exportado correctamente.');
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed.tenants || !parsed.tickets || !parsed.auditLogs) {
          throw new Error('Estructura inválida');
        }
        setDb(parsed);
        pushToast('Respaldo restaurado exitosamente.');
      } catch {
        pushToast('Archivo de respaldo JSON inválido.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-bold text-slate-800">Registro Inmutable (Append-Only)</span>
          <select
            value={tableFilter}
            onChange={(e) => setTableFilter(e.target.value)}
            className="ml-2 px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
          >
            <option value="ALL">Todas las tablas</option>
            <option value="tickets">tickets</option>
            <option value="inventory_movements">inventory_movements</option>
            <option value="impersonation_sessions">impersonation_sessions</option>
            <option value="custom_field_definitions">custom_field_definitions</option>
            <option value="tenants">tenants</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportBackup}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar Respaldo JSON
          </button>
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Restaurar JSON
            <input type="file" accept="application/json" onChange={handleImportBackup} className="hidden" />
          </label>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {logs.map((log) => (
          <div key={log.id} className="p-3.5 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-100 font-mono font-bold text-slate-700">
                  {log.action}
                </span>
                <span className="font-mono font-bold text-indigo-700">{log.entityTable}</span>
                <span className="text-slate-700">por <strong>{log.actorName}</strong></span>
                {log.impersonatedByName && (
                  <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold text-[10px]">
                    Impersonado por: {log.impersonatedByName}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-400">
                <span className="font-mono">{log.ipAddress}</span>
                <span>{formatDate(log.createdAt)}</span>
                <button
                  onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
                  className="text-indigo-600 font-semibold hover:underline cursor-pointer"
                >
                  {expandedId === log.id ? 'Ocultar Diff' : 'Ver Diff JSON'}
                </button>
              </div>
            </div>
            {expandedId === log.id && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                <pre className="p-2.5 rounded-lg bg-rose-50 text-rose-900 overflow-x-auto">
                  {JSON.stringify(log.oldValues, null, 2)}
                </pre>
                <pre className="p-2.5 rounded-lg bg-emerald-50 text-emerald-900 overflow-x-auto">
                  {JSON.stringify(log.newValues, null, 2)}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SuperAdminModule({ db, mutateWithAudit, onStartImpersonation, pushToast }) {
  const [selectedTenantId, setSelectedTenantId] = useState(db.tenants[0]?.id || '');
  const [cfLabel, setCfLabel] = useState('');
  const [cfType, setCfType] = useState('TEXT');
  const [cfRequired, setCfRequired] = useState(false);

  const [impTenantId, setImpTenantId] = useState(db.tenants[0]?.id || '');
  const [impReason, setImpReason] = useState('');
  const [impDuration, setImpDuration] = useState(30);
  const [impTotp, setImpTotp] = useState(DEMO_TOTP_CODE);

  const toggleModule = (tenantObj, modKey) => {
    const nextModules = { ...tenantObj.activeModules, [modKey]: !tenantObj.activeModules[modKey] };
    mutateWithAudit(
      (prev) => ({
        ...prev,
        tenants: prev.tenants.map((t) =>
          t.id === tenantObj.id ? { ...t, activeModules: nextModules } : t,
        ),
      }),
      {
        tenantId: tenantObj.id,
        action: 'UPDATE',
        entityTable: 'tenants',
        entityId: tenantObj.id,
        oldValues: { activeModules: tenantObj.activeModules },
        newValues: { activeModules: nextModules },
      },
    );
    pushToast(`Módulo ${modKey} actualizado para ${tenantObj.name}.`);
  };

  const handleAddCustomField = (e) => {
    e.preventDefault();
    if (!selectedTenantId || !cfLabel.trim()) return;
    const key = cfLabel
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_');

    const newCf = {
      id: uid('cf'),
      tenantId: selectedTenantId,
      entityType: 'TICKET',
      fieldKey: key,
      label: cfLabel.trim(),
      dataType: cfType,
      options: cfType === 'SELECT' ? ['Opción A', 'Opción B', 'Opción C'] : [],
      isRequired: cfRequired,
      isActive: true,
    };

    mutateWithAudit(
      (prev) => ({
        ...prev,
        customFieldDefinitions: [...prev.customFieldDefinitions, newCf],
      }),
      {
        tenantId: selectedTenantId,
        action: 'INSERT',
        entityTable: 'custom_field_definitions',
        entityId: newCf.id,
        oldValues: null,
        newValues: newCf,
      },
    );

    setCfLabel('');
    pushToast(`Campo dinámico "${newCf.label}" agregado sin alterar esquema SQL.`);
  };

  const handleImpersonateSubmit = (e) => {
    e.preventDefault();
    if (impTotp.trim() !== DEMO_TOTP_CODE) {
      pushToast(`TOTP inválido. Usa código demo ${DEMO_TOTP_CODE}.`, 'error');
      return;
    }
    if (impReason.trim().length < 10) {
      pushToast('El motivo de soporte debe tener al menos 10 caracteres.', 'error');
      return;
    }
    onStartImpersonation(impTenantId, impReason.trim(), Number(impDuration));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-600" />
          Empresas Registradas y Feature Flags de Módulos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {db.tenants.map((t) => (
            <div key={t.id} className="p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm text-slate-900">{t.name}</div>
                  <div className="text-xs font-mono text-slate-500">{t.slug}.soportecore.com · {t.plan}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['tickets', 'inventory', 'workshop'].map((mod) => (
                  <button
                    key={mod}
                    onClick={() => toggleModule(t, mod)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      t.activeModules[mod]
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}
                  >
                    {mod}: {t.activeModules[mod] ? 'ON' : 'OFF'}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <form onSubmit={handleAddCustomField} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-sm text-slate-900">Campos Dinámicos JSONB por Empresa</h3>
          <select
            value={selectedTenantId}
            onChange={(e) => setSelectedTenantId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
          >
            {db.tenants.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={cfLabel}
              onChange={(e) => setCfLabel(e.target.value)}
              placeholder="Etiqueta (ej. N° Activo)"
              required
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <select
              value={cfType}
              onChange={(e) => setCfType(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              <option value="TEXT">Texto</option>
              <option value="NUMBER">Número</option>
              <option value="BOOLEAN">Booleano</option>
              <option value="SELECT">Lista (Select)</option>
            </select>
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-slate-700">
            <input type="checkbox" checked={cfRequired} onChange={(e) => setCfRequired(e.target.checked)} />
            Campo obligatorio
          </label>
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
          >
            Agregar Campo Dinámico
          </button>
        </form>

        <form onSubmit={handleImpersonateSubmit} className="bg-rose-50/50 rounded-xl border border-rose-200 p-5 space-y-3">
          <h3 className="font-bold text-sm text-rose-900 flex items-center gap-2">
            <Eye className="w-4 h-4 text-rose-600" />
            Iniciar Impersonación Controlada (Soporte)
          </h3>
          <select
            value={impTenantId}
            onChange={(e) => setImpTenantId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-rose-200 bg-white text-xs"
          >
            {db.tenants.map((t) => (
              <option key={t.id} value={t.id}>
                Entrar a: {t.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={impReason}
            onChange={(e) => setImpReason(e.target.value)}
            placeholder="Motivo obligatorio (mín. 10 caracteres, ej. Ticket #SUP-409)..."
            required
            className="w-full px-3 py-2 rounded-lg border border-rose-200 bg-white text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min={5}
              max={60}
              value={impDuration}
              onChange={(e) => setImpDuration(e.target.value)}
              className="px-3 py-2 rounded-lg border border-rose-200 bg-white text-xs"
              placeholder="Minutos (5-60)"
            />
            <input
              type="text"
              value={impTotp}
              onChange={(e) => setImpTotp(e.target.value)}
              placeholder={`TOTP (${DEMO_TOTP_CODE})`}
              className="px-3 py-2 rounded-lg border border-rose-200 bg-white text-xs font-mono"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 inline mr-1.5" />
            Entrar en Modo Soporte Auditado
          </button>
        </form>
      </div>
    </div>
  );
}
