// Central app constants — single source of truth for statuses, categories, roles, and routes.

export const ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
  STAFF: 'staff',
};

export const STATUSES = {
  SUBMITTED: 'Submitted',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
};

export const STATUS_ORDER = [STATUSES.SUBMITTED, STATUSES.IN_PROGRESS, STATUSES.RESOLVED];

export const STATUS_COLORS = {
  'Submitted': 'badge-warning',
  'In Progress': 'badge-info',
  'Resolved': 'badge-success',
};

export const CATEGORIES = [
  'Electrical',
  'Plumbing',
  'Cleaning',
  'Furniture',
  'Water supply',
  'Other',
];

export const CATEGORY_ICONS = {
  Electrical: ' Zap',
  Plumbing: 'Wrench',
  Cleaning: 'Sparkles',
  Furniture: 'Armchair',
  'Water supply': 'Droplets',
  Other: 'Tag',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  STUDENT: '/student',
  ADMIN: '/admin',
 ALL_STAFF: '/users/all-staffs',
  STAFF: '/staff',
};

export const ROLE_DASHBOARD = {
  student: ROUTES.STUDENT,
  admin: ROUTES.ADMIN,
  staff: ROUTES.STAFF,
};

// Validation thresholds
export const VALIDATION = {
  TITLE_MIN: 5,
  DESCRIPTION_MIN: 15,
  TITLE_MAX: 100,
  DESCRIPTION_MAX: 1000,
};

export const MOTION_DURATION = {
  fast: 0.15,
  normal: 0.22,
  slow: 0.3,
};
