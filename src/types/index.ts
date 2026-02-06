// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'client' | 'admin';
  createdAt: Date;
}

// Company Registration Types
export interface CompanyRegistration {
  id: string;
  userId: string;
  status: 'draft' | 'submitted' | 'in_review' | 'approved' | 'completed';
  currentStep: number;
  
  // Step 1: Company Info
  companyName: string;
  companyType: 'SARL' | 'SAS' | 'SARLAU' | 'SNC' | 'SCS' | '';
  activitySector: string;
  activityDescription: string;
  
  // Step 2: Location
  city: 'casablanca' | 'rabat' | 'marrakech' | 'tanger' | 'essaouira' | '';
  address: string;
  officeType: 'virtual' | 'physical' | '';
  
  // Step 3: Partners
  partners: Partner[];
  
  // Step 4: Documents
  documents: Document[];
  
  createdAt: Date;
  updatedAt: Date;
}

export interface Partner {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cin: string;
  address: string;
  sharePercentage: number;
  isManager: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  status: 'pending' | 'uploaded' | 'verified';
  uploadedAt?: Date;
  fileUrl?: string;
}

// Service Types
export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  price: number;
  popular?: boolean;
}

// Dashboard Types
export interface DashboardStats {
  totalCompanies: number;
  activeCompanies: number;
  pendingDocuments: number;
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: 'company_created' | 'document_uploaded' | 'status_changed' | 'message';
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// Admin Types
export interface AdminStats {
  totalClients: number;
  totalCompanies: number;
  pendingApplications: number;
  monthlyRevenue: number;
}

export interface ClientApplication {
  id: string;
  clientName: string;
  companyName: string;
  companyType: string;
  city: string;
  status: CompanyRegistration['status'];
  submittedAt: Date;
  assignedTo?: string;
}
