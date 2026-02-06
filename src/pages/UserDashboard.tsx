import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, MessageSquare, Settings, Bell, 
  Building2, TrendingUp, Calendar, Download, CheckCircle, 
  ChevronRight, Plus, User, Upload
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTranslation } from 'react-i18next';

export default function UserDashboard() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const { user } = useAuth();

  const sidebarItems = [
    { id: 'overview', label: t('user_dashboard.sidebar.overview'), icon: LayoutDashboard },
    { id: 'companies', label: t('user_dashboard.sidebar.companies'), icon: Building2 },
    { id: 'documents', label: t('user_dashboard.sidebar.documents'), icon: FileText },
    { id: 'messages', label: t('user_dashboard.sidebar.messages'), icon: MessageSquare },
    { id: 'settings', label: t('user_dashboard.sidebar.settings'), icon: Settings },
  ];

  const mockCompanies = [
    { 
      id: '1', 
      name: 'Maroc Tech Solutions SARL', 
      status: 'active',
      rcNumber: 'RC-123456',
      city: 'Casablanca',
      createdAt: '2024-01-15',
      nextDeadline: '2024-03-15',
    },
    { 
      id: '2', 
      name: 'Atlas Consulting SAS', 
      status: 'pending',
      rcNumber: 'En cours',
      city: 'Rabat',
      createdAt: '2024-02-01',
      nextDeadline: 'En attente',
    },
  ];

  const mockDocuments = [
    { id: '1', name: 'Bilan comptable 2023.pdf', type: 'comptabilite', date: '2024-01-20', size: '2.4 MB' },
    { id: '2', name: 'Déclaration TVA Q4.pdf', type: 'fiscal', date: '2024-01-15', size: '1.1 MB' },
    { id: '3', name: 'Contrat de bail.pdf', type: 'juridique', date: '2024-01-10', size: '856 KB' },
  ];

  const mockActivities = [
    { id: '1', text: 'Bilan comptable Q3 téléchargé', time: 'Il y a 2 jours', type: 'doc' },
    { id: '2', text: 'Déclaration TVA soumise', time: 'Il y a 5 jours', type: 'tax' },
    { id: '3', text: 'Message de Tayb Bouchra', time: 'Il y a 1 semaine', type: 'msg' },
    { id: '4', text: 'Nouvelle entreprise créée', time: 'Il y a 2 semaines', type: 'company' },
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
                    <Building2 className="w-5 h-5 text-[#1E3A5F]" />
                  </div>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">+1 ce mois</span>
                </div>
                <p className="text-2xl font-bold text-[#101827]">2</p>
                <p className="text-sm text-gray-600">{t('user_dashboard.stats.companies')}</p>
              </div>

              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A227]/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#C9A227]" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#101827]">245K {t('pricing.currency')}</p>
                <p className="text-sm text-gray-600">{t('user_dashboard.stats.revenue')}</p>
              </div>

              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#101827]">12</p>
                <p className="text-sm text-gray-600">{t('user_dashboard.sidebar.documents')}</p>
              </div>

              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#101827]">15</p>
                <p className="text-sm text-gray-600">{t('user_dashboard.stats.days_left')}</p>
              </div>
            </div>

            {/* Companies & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* My Companies */}
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-[#101827]">{t('user_dashboard.companies.title')}</h3>
                  <Link to="/register-company" className="text-sm text-[#1E3A5F] hover:underline flex items-center gap-1">
                    <Plus className="w-4 h-4" />
                    {t('user_dashboard.companies.new')}
                  </Link>
                </div>
                <div className="space-y-4">
                  {mockCompanies.map((company) => (
                    <div key={company.id} className="p-4 rounded-xl bg-[#F6F7F9] border border-gray-100">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-[#101827]">{company.name}</h4>
                          <p className="text-sm text-gray-500">{company.rcNumber} · {company.city}</p>
                        </div>
                        <span className={`status-badge ${company.status}`}>
                          {company.status === 'active' ? t('user_dashboard.companies.active') : t('user_dashboard.companies.pending')}
                        </span>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
                        <span className="text-xs text-gray-500">{t('user_dashboard.stats.days_left')}: {company.nextDeadline}</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="dashboard-card">
                <h3 className="text-lg font-bold text-[#101827] mb-6">{t('admin.charts.recent_activity')}</h3>
                <div className="space-y-4">
                  {mockActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        activity.type === 'doc' ? 'bg-blue-100' :
                        activity.type === 'tax' ? 'bg-green-100' :
                        activity.type === 'msg' ? 'bg-purple-100' : 'bg-amber-100'
                      }`}>
                        {activity.type === 'doc' && <FileText className="w-5 h-5 text-blue-600" />}
                        {activity.type === 'tax' && <CheckCircle className="w-5 h-5 text-green-600" />}
                        {activity.type === 'msg' && <MessageSquare className="w-5 h-5 text-purple-600" />}
                        {activity.type === 'company' && <Building2 className="w-5 h-5 text-amber-600" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-[#101827]">{activity.text}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dashboard-card">
              <h3 className="text-lg font-bold text-[#101827] mb-4">{t('user_dashboard.quick_actions.title')}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button className="p-4 rounded-xl bg-[#F6F7F9] hover:bg-[#EAF0F6] transition-colors text-center">
                  <Upload className="w-6 h-6 text-[#1E3A5F] mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('user_dashboard.quick_actions.upload')}</span>
                </button>
                <button className="p-4 rounded-xl bg-[#F6F7F9] hover:bg-[#EAF0F6] transition-colors text-center">
                  <MessageSquare className="w-6 h-6 text-[#1E3A5F] mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('user_dashboard.quick_actions.contact')}</span>
                </button>
                <button className="p-4 rounded-xl bg-[#F6F7F9] hover:bg-[#EAF0F6] transition-colors text-center">
                  <Download className="w-6 h-6 text-[#1E3A5F] mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('user_dashboard.quick_actions.download')}</span>
                </button>
                <Link to="/register-company" className="p-4 rounded-xl bg-[#F6F7F9] hover:bg-[#EAF0F6] transition-colors text-center">
                  <Plus className="w-6 h-6 text-[#1E3A5F] mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('user_dashboard.quick_actions.new_company')}</span>
                </Link>
              </div>
            </div>
          </div>
        );

      case 'companies':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#101827]">{t('user_dashboard.companies.title')}</h2>
              <Link to="/register-company" className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                {t('user_dashboard.companies.new')}
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {mockCompanies.map((company) => (
                <div key={company.id} className="dashboard-card">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-[#1E3A5F]/10 flex items-center justify-center">
                        <Building2 className="w-7 h-7 text-[#1E3A5F]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#101827]">{company.name}</h3>
                        <p className="text-sm text-gray-500">{company.rcNumber} · {company.city}</p>
                        <p className="text-xs text-gray-400 mt-1">Créée le {company.createdAt}</p>
                      </div>
                    </div>
                    <span className={`status-badge ${company.status}`}>
                      {company.status === 'active' ? t('user_dashboard.companies.active') : t('user_dashboard.companies.pending')}
                    </span>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-4">
                    <button className="text-sm text-[#1E3A5F] hover:underline">{t('user_dashboard.companies.details')}</button>
                    <button className="text-sm text-[#1E3A5F] hover:underline">{t('user_dashboard.sidebar.documents')}</button>
                    <button className="text-sm text-[#1E3A5F] hover:underline">{t('user_dashboard.companies.accounting')}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#101827]">{t('user_dashboard.sidebar.documents')}</h2>
              <button className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                {t('user_dashboard.quick_actions.upload')}
              </button>
            </div>
            <div className="dashboard-card">
              <div className="space-y-3">
                {mockDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 rounded-xl bg-[#F6F7F9]">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-[#101827]">{doc.name}</p>
                        <p className="text-xs text-gray-500">{doc.date} · {doc.size}</p>
                      </div>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                      <Download className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'messages':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#101827]">{t('user_dashboard.sidebar.messages')}</h2>
            <div className="dashboard-card text-center py-12">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">Aucun message pour le moment</p>
              <button className="btn-primary mt-4">{t('user_dashboard.quick_actions.contact')}</button>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#101827]">{t('user_dashboard.sidebar.settings')}</h2>
            <div className="dashboard-card">
              <h3 className="text-lg font-bold text-[#101827] mb-4">Informations personnelles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                  <input type="text" defaultValue={user?.firstName} className="moroccan-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                  <input type="text" defaultValue={user?.lastName} className="moroccan-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" defaultValue={user?.email} className="moroccan-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input type="tel" defaultValue={user?.phone} className="moroccan-input" />
                </div>
              </div>
              <button className="btn-primary mt-6">Enregistrer les modifications</button>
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
              <span className="text-lg font-bold text-[#1E3A5F]">Taybcompta</span>
            </Link>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#1E3A5F] flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="hidden sm:block text-sm font-medium">{user?.firstName}</span>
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
