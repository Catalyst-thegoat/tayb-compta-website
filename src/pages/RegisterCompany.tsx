import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, MapPin, Users, FileText, ChevronRight, ChevronLeft, 
  Check, Upload, Plus, Trash2, ArrowRight 
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTranslation } from 'react-i18next';

const companyTypes = [
  { value: 'SARL', label: 'SARL - Société à Responsabilité Limitée', description: 'Le plus courant, 1 à 50 associés' },
  { value: 'SAS', label: 'SAS - Société par Actions Simplifiée', description: 'Flexible, minimum 1 associé' },
  { value: 'SARLAU', label: 'SARLAU - SARL à Associé Unique', description: '1 seul associé' },
  { value: 'SNC', label: 'SNC - Société en Nom Collectif', description: '2 associés minimum' },
  { value: 'SCS', label: 'SCS - Société en Commandite Simple', description: 'Associés commandités et commanditaires' },
];

const cities = [
  { value: 'casablanca', label: 'Casablanca' },
  { value: 'rabat', label: 'Rabat' },
  { value: 'marrakech', label: 'Marrakech' },
  { value: 'tanger', label: 'Tanger' },
  { value: 'essaouira', label: 'Essaouira' },
];

export default function RegisterCompany() {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { isAuthenticated } = useAuth();

  const steps = [
    { id: 1, title: t('register.title'), icon: Building2 }, // Reusing title or creating new keys if needed
    { id: 2, title: t('cities.title').split(' ')[0] || 'Localisation', icon: MapPin },
    { id: 3, title: t('about.title').split(' ')[0] || 'Associés', icon: Users }, // Fallback to 'Associés' if translation vague
    { id: 4, title: t('dashboard.features.1').split(' ')[0] || 'Documents', icon: FileText },
  ];

  // Form data
  const [formData, setFormData] = useState({
    companyName: '',
    companyType: '',
    activitySector: '',
    activityDescription: '',
    city: '',
    address: '',
    officeType: 'virtual',
    partners: [{ id: '1', firstName: '', lastName: '', email: '', phone: '', cin: '', address: '', sharePercentage: 100, isManager: true }],
    documents: [],
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addPartner = () => {
    const newPartner = { 
      id: Date.now().toString(), 
      firstName: '', 
      lastName: '', 
      email: '', 
      phone: '', 
      cin: '', 
      address: '', 
      sharePercentage: 0, 
      isManager: false 
    };
    setFormData(prev => ({ 
      ...prev, 
      partners: [...prev.partners, newPartner] 
    }));
  };

  const removePartner = (id: string) => {
    if (formData.partners.length > 1) {
      setFormData(prev => ({ 
        ...prev, 
        partners: prev.partners.filter(p => p.id !== id) 
      }));
    }
  };

  const updatePartner = (id: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      partners: prev.partners.map(p => p.id === id ? { ...p, [field]: value } : p)
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F6F7F9] py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="moroccan-tile p-10 text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-[#101827] mb-4">
              Demande envoyée avec succès !
            </h2>
            <p className="text-gray-600 mb-8">
              Notre équipe va étudier votre dossier et vous contactera dans les 24 heures 
              pour finaliser la création de votre entreprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="btn-primary inline-flex items-center justify-center gap-2">
                Retour à l'accueil
                <ArrowRight className="w-4 h-4" />
              </Link>
              {isAuthenticated && (
                <Link to="/dashboard" className="btn-secondary inline-flex items-center justify-center">
                  {t('nav.my_space')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F9] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-bold text-[#1E3A5F]">Taybcompta</span>
          </Link>
          <h1 className="text-3xl font-bold text-[#101827] mb-2">
            {t('register.title')}
          </h1>
          <p className="text-gray-600">
            {t('register.subtitle')}
          </p>
        </div>

        {/* Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      currentStep >= step.id
                        ? 'bg-[#1E3A5F] text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium ${
                      currentStep >= step.id ? 'text-[#1E3A5F]' : 'text-gray-500'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 lg:w-24 h-1 mx-2 transition-all ${
                      currentStep > step.id ? 'bg-[#1E3A5F]' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="moroccan-tile p-6 lg:p-10">
          {/* Step 1: Company Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#101827] mb-6">Informations de l'entreprise</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('register.company_name')} *
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => updateFormData('companyName', e.target.value)}
                  className="moroccan-input"
                  placeholder="Ex: Maroc Tech Solutions"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Forme juridique *
                </label>
                <select
                  value={formData.companyType}
                  onChange={(e) => updateFormData('companyType', e.target.value)}
                  className="moroccan-input"
                  required
                >
                  <option value="">Sélectionnez un type</option>
                  {companyTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {formData.companyType && (
                  <p className="mt-2 text-sm text-gray-500">
                    {companyTypes.find(t => t.value === formData.companyType)?.description}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('register.activity')} *
                </label>
                <input
                  type="text"
                  value={formData.activitySector}
                  onChange={(e) => updateFormData('activitySector', e.target.value)}
                  className="moroccan-input"
                  placeholder="Ex: Technologies de l'information"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description de l'activité
                </label>
                <textarea
                  value={formData.activityDescription}
                  onChange={(e) => updateFormData('activityDescription', e.target.value)}
                  className="moroccan-input resize-none"
                  rows={3}
                  placeholder="Décrivez brièvement votre activité..."
                />
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#101827] mb-6">Localisation</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ville d'immatriculation *
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => updateFormData('city', e.target.value)}
                  className="moroccan-input"
                  required
                >
                  <option value="">Sélectionnez une ville</option>
                  {cities.map((city) => (
                    <option key={city.value} value={city.value}>
                      {city.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse du siège social *
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => updateFormData('address', e.target.value)}
                  className="moroccan-input"
                  placeholder="Ex: 123 Boulevard Mohammed V, Casablanca"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Type de bureau *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.officeType === 'virtual'
                        ? 'border-[#1E3A5F] bg-[#1E3A5F]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="officeType"
                      value="virtual"
                      checked={formData.officeType === 'virtual'}
                      onChange={(e) => updateFormData('officeType', e.target.value)}
                      className="hidden"
                    />
                    <div className="font-semibold text-[#101827]">Bureau virtuel</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {t('services.items.virtual_office.description')}
                    </div>
                  </label>
                  <label
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.officeType === 'physical'
                        ? 'border-[#1E3A5F] bg-[#1E3A5F]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="officeType"
                      value="physical"
                      checked={formData.officeType === 'physical'}
                      onChange={(e) => updateFormData('officeType', e.target.value)}
                      className="hidden"
                    />
                    <div className="font-semibold text-[#101827]">Bureau physique</div>
                    <div className="text-sm text-gray-600 mt-1">
                      J'ai déjà un local professionnel
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Partners */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#101827]">Associés</h2>
                <button
                  type="button"
                  onClick={addPartner}
                  className="flex items-center gap-2 text-[#1E3A5F] font-medium hover:underline"
                >
                  <Plus className="w-5 h-5" />
                  Ajouter un associé
                </button>
              </div>

              {formData.partners.map((partner, index) => (
                <div key={partner.id} className="p-5 rounded-xl bg-[#F6F7F9] border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-[#101827]">Associé {index + 1}</h3>
                    {formData.partners.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePartner(partner.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={partner.firstName}
                      onChange={(e) => updatePartner(partner.id, 'firstName', e.target.value)}
                      className="moroccan-input"
                      placeholder="Prénom *"
                      required
                    />
                    <input
                      type="text"
                      value={partner.lastName}
                      onChange={(e) => updatePartner(partner.id, 'lastName', e.target.value)}
                      className="moroccan-input"
                      placeholder="Nom *"
                      required
                    />
                    <input
                      type="email"
                      value={partner.email}
                      onChange={(e) => updatePartner(partner.id, 'email', e.target.value)}
                      className="moroccan-input"
                      placeholder="Email *"
                      required
                    />
                    <input
                      type="tel"
                      value={partner.phone}
                      onChange={(e) => updatePartner(partner.id, 'phone', e.target.value)}
                      className="moroccan-input"
                      placeholder="Téléphone *"
                      required
                    />
                    <input
                      type="text"
                      value={partner.cin}
                      onChange={(e) => updatePartner(partner.id, 'cin', e.target.value)}
                      className="moroccan-input"
                      placeholder="CIN / Passeport *"
                      required
                    />
                    <input
                      type="number"
                      value={partner.sharePercentage}
                      onChange={(e) => updatePartner(partner.id, 'sharePercentage', parseInt(e.target.value) || 0)}
                      className="moroccan-input"
                      placeholder="% de parts *"
                      min="0"
                      max="100"
                      required
                    />
                  </div>

                  <div className="mt-4">
                    <input
                      type="text"
                      value={partner.address}
                      onChange={(e) => updatePartner(partner.id, 'address', e.target.value)}
                      className="moroccan-input"
                      placeholder="Adresse complète *"
                      required
                    />
                  </div>

                  <label className="flex items-center gap-2 mt-4">
                    <input
                      type="checkbox"
                      checked={partner.isManager}
                      onChange={(e) => updatePartner(partner.id, 'isManager', e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    <span className="text-sm text-gray-700">Cet associé est gérant</span>
                  </label>
                </div>
              ))}
            </div>
          )}

          {/* Step 4: Documents */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#101827] mb-6">Documents requis</h2>
              
              <div className="space-y-4">
                {[
                  { name: 'CIN/Passeport (recto-verso)', required: true },
                  { name: 'Justificatif de domicile', required: true },
                  { name: 'Attestation de réservation de dénomination', required: false },
                  { name: 'Attestation de dépôt de capital', required: false },
                ].map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-[#1E3A5F] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center">
                        <Upload className="w-5 h-5 text-[#1E3A5F]" />
                      </div>
                      <div>
                        <p className="font-medium text-[#101827]">{doc.name}</p>
                        {doc.required && <p className="text-xs text-red-500">Obligatoire</p>}
                      </div>
                    </div>
                    <button type="button" className="btn-secondary text-sm py-2 px-4">
                      Sélectionner
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <p className="text-sm text-amber-800">
                  <strong>Note :</strong> Vous pouvez également nous envoyer ces documents plus tard par email 
                  ou les déposer directement dans votre espace client une fois votre compte créé.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-[#1E3A5F] hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Précédent
            </button>

            <button
              type="button"
              onClick={nextStep}
              disabled={isSubmitting}
              className="btn-primary flex items-center gap-2"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : currentStep === 4 ? (
                <>
                  {t('register.submit')}
                  <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  Continuer
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
