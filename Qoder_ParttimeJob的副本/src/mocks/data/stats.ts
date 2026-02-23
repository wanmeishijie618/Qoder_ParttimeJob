export interface DashboardOverview {
  totalPlatforms: number;
  totalJobs: number;
  activeJobs: number;
  todayNewJobs: number;
  totalViews: number;
  totalApplies: number;
}

export interface TrendData {
  date: string;
  newJobs: number;
  activeJobs: number;
  views: number;
  applies: number;
}

export interface PlatformDistribution {
  platform: string;
  count: number;
}

export interface CategoryDistribution {
  category: string;
  count: number;
}

export interface SyncStatusItem {
  platformId: string;
  platformName: string;
  lastSyncTime: string;
  status: 'success' | 'failed' | 'pending';
  syncedCount: number;
}

// 概览数据
export const overview: DashboardOverview = {
  totalPlatforms: 6,
  totalJobs: 16849,
  activeJobs: 14558,
  todayNewJobs: 87,
  totalViews: 245678,
  totalApplies: 12345,
};

// 趋势数据 (最近30天)
export const trendData: TrendData[] = [
  { date: '2026-01-24', newJobs: 45, activeJobs: 14102, views: 8234, applies: 412 },
  { date: '2026-01-25', newJobs: 52, activeJobs: 14145, views: 8567, applies: 438 },
  { date: '2026-01-26', newJobs: 38, activeJobs: 14167, views: 7891, applies: 395 },
  { date: '2026-01-27', newJobs: 61, activeJobs: 14203, views: 9123, applies: 456 },
  { date: '2026-01-28', newJobs: 48, activeJobs: 14238, views: 8456, applies: 423 },
  { date: '2026-01-29', newJobs: 55, activeJobs: 14276, views: 8789, applies: 441 },
  { date: '2026-01-30', newJobs: 42, activeJobs: 14301, views: 8012, applies: 398 },
  { date: '2026-01-31', newJobs: 58, activeJobs: 14342, views: 9234, applies: 467 },
  { date: '2026-02-01', newJobs: 67, activeJobs: 14389, views: 9567, applies: 489 },
  { date: '2026-02-02', newJobs: 49, activeJobs: 14421, views: 8345, applies: 418 },
  { date: '2026-02-03', newJobs: 54, activeJobs: 14456, views: 8678, applies: 434 },
  { date: '2026-02-04', newJobs: 62, activeJobs: 14498, views: 9012, applies: 451 },
  { date: '2026-02-05', newJobs: 46, activeJobs: 14527, views: 8234, applies: 412 },
  { date: '2026-02-06', newJobs: 71, activeJobs: 14578, views: 9456, applies: 478 },
  { date: '2026-02-07', newJobs: 53, activeJobs: 14612, views: 8567, applies: 429 },
  { date: '2026-02-08', newJobs: 59, activeJobs: 14651, views: 8890, applies: 445 },
  { date: '2026-02-09', newJobs: 44, activeJobs: 14678, views: 8123, applies: 406 },
  { date: '2026-02-10', newJobs: 68, activeJobs: 14726, views: 9234, applies: 462 },
  { date: '2026-02-11', newJobs: 51, activeJobs: 14758, views: 8456, applies: 423 },
  { date: '2026-02-12', newJobs: 57, activeJobs: 14795, views: 8789, applies: 440 },
  { date: '2026-02-13', newJobs: 63, activeJobs: 14838, views: 9012, applies: 451 },
  { date: '2026-02-14', newJobs: 48, activeJobs: 14869, views: 8345, applies: 417 },
  { date: '2026-02-15', newJobs: 72, activeJobs: 14921, views: 9567, applies: 484 },
  { date: '2026-02-16', newJobs: 55, activeJobs: 14956, views: 8678, applies: 434 },
  { date: '2026-02-17', newJobs: 60, activeJobs: 14996, views: 8901, applies: 446 },
  { date: '2026-02-18', newJobs: 47, activeJobs: 15026, views: 8234, applies: 412 },
  { date: '2026-02-19', newJobs: 65, activeJobs: 15071, views: 9123, applies: 458 },
  { date: '2026-02-20', newJobs: 58, activeJobs: 15109, views: 8567, applies: 429 },
  { date: '2026-02-21', newJobs: 69, activeJobs: 15158, views: 9345, applies: 471 },
  { date: '2026-02-22', newJobs: 74, activeJobs: 15212, views: 9678, applies: 492 },
  { date: '2026-02-23', newJobs: 87, activeJobs: 14558, views: 10234, applies: 518 },
];

// 平台分布
export const platformDistribution: PlatformDistribution[] = [
  { platform: '兼职猫', count: 4567 },
  { platform: '斗米兼职', count: 3821 },
  { platform: '青团社', count: 2945 },
  { platform: '来活儿', count: 2108 },
  { platform: '口袋兼职', count: 1876 },
  { platform: '探鹿兼职', count: 1532 },
];

// 分类分布
export const categoryDistribution: CategoryDistribution[] = [
  { category: '物流配送', count: 218 },
  { category: '促销导购', count: 203 },
  { category: '教育培训', count: 187 },
  { category: '餐饮服务', count: 156 },
  { category: '互联网/设计', count: 142 },
  { category: '其他', count: 124 },
  { category: '活动执行', count: 95 },
  { category: '翻译写作', count: 78 },
];

// 同步状态列表
export const syncStatusList: SyncStatusItem[] = [
  {
    platformId: 'plat-1',
    platformName: '兼职猫',
    lastSyncTime: '2026-02-23T10:30:00+08:00',
    status: 'success',
    syncedCount: 156,
  },
  {
    platformId: 'plat-2',
    platformName: '斗米兼职',
    lastSyncTime: '2026-02-23T09:00:00+08:00',
    status: 'success',
    syncedCount: 203,
  },
  {
    platformId: 'plat-3',
    platformName: '青团社',
    lastSyncTime: '2026-02-23T07:00:00+08:00',
    status: 'success',
    syncedCount: 187,
  },
  {
    platformId: 'plat-4',
    platformName: '口袋兼职',
    lastSyncTime: '2026-02-23T09:00:00+08:00',
    status: 'success',
    syncedCount: 142,
  },
  {
    platformId: 'plat-5',
    platformName: '探鹿兼职',
    lastSyncTime: '2026-02-23T08:00:00+08:00',
    status: 'success',
    syncedCount: 95,
  },
  {
    platformId: 'plat-6',
    platformName: '来活儿',
    lastSyncTime: '2026-02-23T08:00:00+08:00',
    status: 'failed',
    syncedCount: 0,
  },
];
