export interface Wing {
  id: 'army' | 'navy' | 'air' | string;
  name: string;
  unit_name: string;
  puo_name?: string | null;
  puo_contact?: string | null;
  badge_url?: string | null;
  description?: string | null;
  role_summary?: string | null;
  service_type?: string | null;
  parent_coverage?: string | null;
  established_info?: string | null;
  facebook_url?: string | null;
  facebook_display?: string | null;
  followers_count?: string | null;
}

export interface Event {
  id: number;
  wing_id: string;
  title: string;
  description?: string | null;
  event_date: string;
  location?: string | null;
  created_at: string;
}

export interface Notice {
  id: number;
  wing_id?: string | null;
  title: string;
  body: string;
  pinned: number;
  published_at: string;
}

export interface GalleryItem {
  id: number;
  wing_id?: string | null;
  r2_key: string;
  caption?: string | null;
  event_id?: number | null;
  uploaded_at: string;
}

export interface Application {
  id: number;
  wing_id: string;
  full_name: string;
  student_id: string;
  department: string;
  session: string;
  phone: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected' | string;
  submitted_at: string;
}

export interface Download {
  id: number;
  wing_id?: string | null;
  title: string;
  r2_key: string;
  category?: string | null;
}
