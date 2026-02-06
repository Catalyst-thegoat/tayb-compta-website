import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Building2, FileText, Settings, Bell, 
  CheckCircle, Clock, 
  ChevronRight, Search, Filter, MoreVertical, User, LogOut,
  DollarSign, ArrowUpRight
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTranslation } from 'react-i18next';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout } = useAuth();

  const sidebarItems = [
    { id: 'overview', label: t('admin.sidebar.overview'), icon: LayoutDashboard },
    { id: 'clients', label: t('admin.sidebar.clients'), icon: Users },
    { id: 'companies', label: t('admin.sidebar.companies'), icon: Building2 },
    { id: 'documents', label: t('admin.sidebar.documents'), icon: FileText },
    { id: 'settings', label: t('admin.sidebar.settings'), icon: Settings },
  ];

  const mockStats = {
    totalClients: 156,
    totalCompanies: 203,
    pendingApplications: 18,
    monthlyRevenue: 125000,
    revenueChange: 12.5,
    newClientsThisMonth: 12,
    completedCompaniesThisMonth: 8,
  };

  const mockClients = [
    { id: '1', name: 'Ahmed Alami', email: 'ahmed@example.com', phone: '+212 6XX-XXXXXX', companies: 2, status: 'active', joinedAt: '2024-01-15' },
    { id: '2', name: 'Sarah Benani', email: 'sarah@example.com', phone: '+212 6XX-XXXXXX', companies: 1, status: 'active', joinedAt: '2024-01-20' },
    { id: '3', name: 'Karim Fassi', email: 'karim@example.com', phone: '+212 6XX-XXXXXX', companies: 3, status: 'inactive', joinedAt: '2023-12-10' },
    { id: '4', name: 'Laila Moussaoui', email: 'laila@example.com', phone: '+212 6XX-XXXXXX', companies: 1, status: 'active', joinedAt: '2024-02-01' },
  ];

  const mockApplications = [
    { id: '1', clientName: 'Mohamed Tahiri', companyName: 'Tech Maroc SARL', companyType: 'SARL', city: 'Casablanca', status: 'pending', submittedAt: '2024-02-05' },
    { id: '2', clientName: 'Fatima Zahra', companyName: 'Belle Vue SAS', companyType: 'SAS', city: 'Marrakech', status: 'in_review', submittedAt: '2024-02-04' },
    { id: '3', clientName: 'Youssef El Amrani', companyName: 'Consulting Pro SARL', companyType: 'SARL', city: 'Rabat', status: 'pending', submittedAt: '2024-02-03' },
    { id: '4', clientName: 'Amina Bennani', companyName: 'Artisanat du Sud', companyType: 'SARLAU', city: 'Essaouira', status: 'approved', submittedAt: '2024-02-01' },
  ];

  const mockRecentActivity = [
    { id: '1', text: 'Nouvelle demande de création SARL', time: 'Il y a 10 min', type: 'new' },
    { id: '2', text: 'Document validé pour Tech Maroc', time: 'Il y a 30 min', type: 'doc' },
    { id: '3', text: 'Nouveau client inscrit', time: 'Il y a 1h', type: 'client' },
    { id: '4', text: 'Déclaration TVA soumise', time: 'Il y a 2h', type: 'tax' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#1E3A5F]" />
                  </div>
                  <span className="flex items-center gap-1 text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    <ArrowUpRight className="w-3 h-3" />
                    +{mockStats.newClientsThisMonth}
                  </span>
                </div>
                <p className="text-2xl font-bold text-[#101827]">{mockStats.totalClients}</p>
                <p className="text-sm text-gray-600">{t('admin.stats.total_clients')}</p>
              </div>

              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A227]/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <span className="flex items-center gap-1 text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    <ArrowUpRight className="w-3 h-3" />
                    +{mockStats.completedCompaniesThisMonth}
                  </span>
                </div>
                <p className="text-2xl font-bold text-[#101827]">{mockStats.totalCompanies}</p>
                <p className="text-sm text-gray-600">{t('admin.stats.companies_created')}</p>
              </div>

              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#101827]">{mockStats.pendingApplications}</p>
                <p className="text-sm text-gray-600">{t('admin.stats.pending')}</p>
              </div>

              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="flex items-center gap-1 text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    <ArrowUpRight className="w-3 h-3" />
                    +{mockStats.revenueChange}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-[#101827]">{mockStats.monthlyRevenue.toLocaleString()} {t('pricing.currency')}</p>
                <p className="text-sm text-gray-600">{t('admin.stats.revenue')}</p>
              </div>
            </div>

            {/* Charts & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Chart Placeholder */}
              <div className="lg:col-span-2 dashboard-card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-[#101827]">{t('admin.charts.monthly_revenue')}</h3>
                  <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
                    <option>This Year</option>
                    <option>2023</option>
                  </select>
                </div>
                <div className="h-64 bg-[#F6F7F9] rounded-xl flex items-end justify-around p-4">
                  {['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'].map((month) => (
                    <div key={month} className="flex flex-col items-center gap-2">
                      <div 
                        className="w-8 bg-[#1E3A5F] rounded-t-lg transition-all hover:bg-[#2A4A73]"
                        style={{ height: `${Math.random() * 150 + 50}px` }}
                      />
                      <span className="text-xs text-gray-500">{month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="dashboard-card">
                <h3 className="text-lg font-bold text-[#101827] mb-6">{t('admin.charts.recent_activity')}</h3>
                <div className="space-y-4">
                  {mockRecentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        activity.type === 'new' ? 'bg-blue-100' :
                        activity.type === 'doc' ? 'bg-green-100' :
                        activity.type === 'client' ? 'bg-purple-100' : 'bg-amber-100'
                      }`}>
                        {activity.type === 'new' && <Building2 className="w-4 h-4 text-blue-600" />}
                        {activity.type === 'doc' && <CheckCircle className="w-4 h-4 text-green-600" />}
                        {activity.type === 'client' && <Users className="w-4 h-4 text-purple-600" />}
                        {activity.type === 'tax' && <DollarSign className="w-4 h-4 text-amber-600" />}
                      </div>
                      <div>
                        <p className="text-sm text-[#101827]">{activity.text}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pending Applications */}
            <div className="dashboard-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-[#101827]">{t('admin.charts.pending_apps')}</h3>
                <button 
                  onClick={() => setActiveTab('companies')}
                  className="text-sm text-[#1E3A5F] hover:underline flex items-center gap-1"
                >
                  {t('admin.charts.see_all')}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.client')}</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.company')}</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.type')}</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.city')}</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.status')}</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.date')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockApplications.slice(0, 3).map((app) => (
                      <tr key={app.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm">{app.clientName}</td>
                        <td className="py-3 px-4 text-sm font-medium">{app.companyName}</td>
                        <td className="py-3 px-4 text-sm">{app.companyType}</td>
                        <td className="py-3 px-4 text-sm">{app.city}</td>
                        <td className="py-3 px-4">
                          <span className={`status-badge ${app.status}`}>
                            {app.status === 'pending' ? 'En attente' :
                             app.status === 'in_review' ? 'En cours' : 'Approuvée'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-500">{app.submittedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'clients':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-[#101827]">{t('admin.sidebar.clients')}</h2>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="moroccan-input pl-10 w-full sm:w-64"
                  />
                </div>
                <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <Filter className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="dashboard-card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.client')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.contact')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.sidebar.companies')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.status')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.joined')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600"></th>
                  </tr>
                </thead>
                <tbody>
                  {mockClients.map((client) => (
                    <tr key={client.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#1E3A5F]/10 flex items-center justify-center">
                            <User className="w-5 h-5 text-[#1E3A5F]" />
                          </div>
                          <span className="font-medium">{client.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm">{client.email}</div>
                        <div className="text-xs text-gray-500">{client.phone}</div>
                      </td>
                      <td className="py-3 px-4 text-sm">{client.companies}</td>
                      <td className="py-3 px-4">
                        <span className={`status-badge ${client.status}`}>
                          {client.status === 'active' ? 'Actif' : 'Inactif'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{client.joinedAt}</td>
                      <td className="py-3 px-4">
                        <button className="p-2 rounded-lg hover:bg-gray-200">
                          <MoreVertical className="w-4 h-4 text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'companies':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#101827]">{t('admin.sidebar.companies')}</h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="moroccan-input pl-10 w-64"
                  />
                </div>
                <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <Filter className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="dashboard-card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.client')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.company')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.type')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.city')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.status')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.date')}</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">{t('admin.table.actions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {mockApplications.map((app) => (
                    <tr key={app.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm">{app.clientName}</td>
                      <td className="py-3 px-4 text-sm font-medium">{app.companyName}</td>
                      <td className="py-3 px-4 text-sm">{app.companyType}</td>
                      <td className="py-3 px-4 text-sm">{app.city}</td>
                      <td className="py-3 px-4">
                        <span className={`status-badge ${app.status}`}>
                          {app.status === 'pending' ? 'En attente' :
                           app.status === 'in_review' ? 'En cours' : 'Approuvée'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{app.submittedAt}</td>
                      <td className="py-3 px-4">
                        <button className="text-sm text-[#1E3A5F] hover:underline">Voir</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#101827]">{t('admin.sidebar.documents')}</h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="moroccan-input pl-10 w-64"
                  />
                </div>
                <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <Filter className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="dashboard-card text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">Gestion des documents en cours de développement</p>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#101827]">{t('admin.sidebar.settings')}</h2>
            <div className="dashboard-card">
              <h3 className="text-lg font-bold text-[#101827] mb-4">Paramètres généraux</h3>
              <p className="text-gray-600">Configuration du système en cours de développement</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9]">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#1E3A5F] flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-lg font-bold text-[#1E3A5F]">Taybcompta Admin</span>
            </Link>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A227] flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="hidden sm:block text-sm font-medium">{user?.firstName}</span>
                <button onClick={logout} className="p-2 rounded-lg hover:bg-gray-100">
                  <LogOut className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="hidden lg:block">
            <div className="dashboard-card sticky top-24">
              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === item.id
                        ? 'bg-[#1E3A5F] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Mobile Sidebar */}
          <div className="lg:hidden">
            <div className="dashboard-card overflow-x-auto">
              <nav className="flex gap-2 min-w-max">
                {sidebarItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
                      activeTab === item.id
                        ? 'bg-[#1E3A5F] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
