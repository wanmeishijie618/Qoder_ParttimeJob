export interface Job {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  categoryName?: string;
  platformId: string;
  platformName?: string;
  platformJobId: string;
  salary: {
    type: 'hourly' | 'daily' | 'monthly' | 'fixed';
    min: number;
    max: number;
  };
  location: {
    province: string;
    city: string;
    district: string;
    address: string;
  };
  requirements: string[];
  benefits: string[];
  contact: {
    name: string;
    phone: string;
    wechat?: string;
  };
  status: 'pending' | 'approved' | 'rejected' | 'offline';
  auditRemark?: string;
  viewCount: number;
  applyCount: number;
  tags: string[];
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobCategory {
  id: string;
  name: string;
  parentId: string | null;
  icon?: string;
  sort: number;
  status: 'active' | 'inactive';
  jobCount: number;
  children?: JobCategory[];
}
