import React from 'react';
import { Card, Row, Col, Statistic, Table, Badge } from 'antd';
import {
  CloudServerOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import { Line, Pie, Column } from '@ant-design/charts';
import dayjs from 'dayjs';
import {
  overview,
  trendData,
  platformDistribution,
  categoryDistribution,
  syncStatusList,
} from '@/mocks/data/stats';
import { SYNC_STATUS_MAP } from '@/utils/constants';
import type { ColumnsType } from 'antd/es/table';
import type { SyncStatusItem } from '@/mocks/data/stats';

const Dashboard: React.FC = () => {
  // Transform trend data for line chart
  const lineChartData = trendData.flatMap((item) => [
    { date: item.date, value: item.newJobs, type: '新增岗位' },
    { date: item.date, value: item.views, type: '浏览量' },
  ]);

  // Line chart config (v2 API)
  const lineConfig = {
    data: lineChartData,
    xField: 'date',
    yField: 'value',
    colorField: 'type',
    smooth: true,
    axis: {
      x: {
        labelFormatter: (val: string) => dayjs(val).format('MM-DD'),
      },
    },
    legend: {
      position: 'top' as const,
    },
  };

  // Pie chart config (v2 API)
  const pieConfig = {
    data: platformDistribution,
    angleField: 'count',
    colorField: 'platform',
    radius: 0.8,
    label: {
      text: (d: { platform: string; count: number }) => `${d.platform}`,
      position: 'outside' as const,
    },
    legend: {
      position: 'right' as const,
    },
    interaction: {
      elementHighlight: true,
    },
  };

  // Column chart config (v2 API)
  const columnConfig = {
    data: categoryDistribution,
    xField: 'category',
    yField: 'count',
    label: {
      text: 'count',
      position: 'outside' as const,
      style: {
        fill: '#000000',
        opacity: 0.6,
      },
    },
    axis: {
      x: {
        labelAutoRotate: false,
      },
    },
  };

  // Sync status table columns
  const syncColumns: ColumnsType<SyncStatusItem> = [
    {
      title: '平台名称',
      dataIndex: 'platformName',
      key: 'platformName',
    },
    {
      title: '最后同步时间',
      dataIndex: 'lastSyncTime',
      key: 'lastSyncTime',
      render: (time: string) => dayjs(time).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '同步状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: 'success' | 'failed' | 'pending') => {
        const statusConfig = SYNC_STATUS_MAP[status];
        return <Badge status={statusConfig.color as 'success' | 'error' | 'processing'} text={statusConfig.text} />;
      },
    },
    {
      title: '同步数量',
      dataIndex: 'syncedCount',
      key: 'syncedCount',
      render: (count: number) => count.toLocaleString(),
    },
  ];

  return (
    <div>
      {/* Row 1: Statistic cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="接入平台数"
              value={overview.totalPlatforms}
              prefix={<CloudServerOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总岗位数"
              value={overview.totalJobs}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="在线岗位数"
              value={overview.activeJobs}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="今日新增"
              value={overview.todayNewJobs}
              prefix={<RiseOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Row 2: Trend chart and platform distribution */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="30天趋势">
            <div style={{ height: 350 }}>
              <Line {...lineConfig} />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="平台分布">
            <div style={{ height: 350 }}>
              <Pie {...pieConfig} />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Row 3: Category distribution and sync status */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <Card title="分类分布">
            <div style={{ height: 350 }}>
              <Column {...columnConfig} />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="平台同步状态">
            <Table
              columns={syncColumns}
              dataSource={syncStatusList}
              rowKey="platformId"
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
