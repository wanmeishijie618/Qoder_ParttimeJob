export const PLATFORM_STATUS_MAP = {
  active: { text: '已启用', color: 'success' },
  inactive: { text: '已停用', color: 'default' },
} as const;

export const JOB_STATUS_MAP = {
  pending: { text: '待审核', color: 'warning' },
  approved: { text: '已上线', color: 'success' },
  rejected: { text: '已驳回', color: 'error' },
  offline: { text: '已下线', color: 'default' },
} as const;

export const SYNC_STATUS_MAP = {
  success: { text: '成功', color: 'success' },
  failed: { text: '失败', color: 'error' },
  pending: { text: '同步中', color: 'processing' },
} as const;

export const CALLBACK_STATUS_MAP = {
  active: { text: '已启用', color: 'success' },
  inactive: { text: '已停用', color: 'default' },
} as const;

export const SALARY_TYPE_MAP = {
  hourly: '时薪',
  daily: '日薪',
  monthly: '月薪',
  fixed: '固定',
} as const;
