import React, { useState, useMemo } from 'react';
import { Card, Select, Table, Space, Button, message, Typography } from 'antd';
import { callbackConfigs } from '@/mocks/data/callbacks';
import { jobs } from '@/mocks/data/jobs';
import type { Job } from '@/types/job';

const { Title } = Typography;

const CallbackBindingPage: React.FC = () => {
  const [selectedConfigId, setSelectedConfigId] = useState<string | undefined>(undefined);
  const [selectedJobIds, setSelectedJobIds] = useState<string[]>([]);

  // 模拟已关联的岗位ID
  const [boundJobs, setBoundJobs] = useState<Record<string, string[]>>({
    'cb-1': ['job-1', 'job-5', 'job-12'],
    'cb-2': ['job-4', 'job-6', 'job-16'],
    'cb-3': ['job-3', 'job-8', 'job-18'],
    'cb-4': ['job-2', 'job-10', 'job-15', 'job-23'],
    'cb-5': ['job-9', 'job-14'],
  });

  const selectedConfig = useMemo(
    () => callbackConfigs.find((c) => c.id === selectedConfigId),
    [selectedConfigId]
  );

  // 已关联的岗位
  const alreadyBoundJobs = useMemo(() => {
    if (!selectedConfigId) return [];
    const jobIds = boundJobs[selectedConfigId] || [];
    return jobs.filter((job) => jobIds.includes(job.id));
  }, [selectedConfigId, boundJobs]);

  // 可关联的岗位 (未关联的岗位)
  const availableJobs = useMemo(() => {
    if (!selectedConfigId) return [];
    const jobIds = boundJobs[selectedConfigId] || [];
    return jobs.filter((job) => !jobIds.includes(job.id) && job.status === 'approved');
  }, [selectedConfigId, boundJobs]);

  // 处理关联岗位
  const handleBindJobs = () => {
    if (!selectedConfigId || selectedJobIds.length === 0) {
      message.warning('请选择要关联的岗位');
      return;
    }

    setBoundJobs((prev) => ({
      ...prev,
      [selectedConfigId]: [...(prev[selectedConfigId] || []), ...selectedJobIds],
    }));

    setSelectedJobIds([]);
    message.success(`成功关联 ${selectedJobIds.length} 个岗位`);
  };

  // 处理取消关联
  const handleUnbindJob = (jobId: string) => {
    if (!selectedConfigId) return;

    setBoundJobs((prev) => ({
      ...prev,
      [selectedConfigId]: (prev[selectedConfigId] || []).filter((id) => id !== jobId),
    }));

    message.success('已取消关联');
  };

  // 已关联岗位表格列
  const boundColumns = [
    {
      title: '岗位标题',
      dataIndex: 'title',
      key: 'title',
      width: 200,
    },
    {
      title: '所属平台',
      dataIndex: 'platformName',
      key: 'platformName',
      width: 120,
    },
    {
      title: '分类',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 120,
    },
    {
      title: '薪资',
      key: 'salary',
      width: 150,
      render: (_: any, record: Job) => {
        const { salary } = record;
        const typeMap: Record<string, string> = {
          hourly: '时薪',
          daily: '日薪',
          monthly: '月薪',
          fixed: '固定',
        };
        return `${salary.min}-${salary.max}元/${typeMap[salary.type] || ''}`;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      fixed: 'right' as const,
      render: (_: any, record: Job) => (
        <Button type="link" size="small" danger onClick={() => handleUnbindJob(record.id)}>
          取消关联
        </Button>
      ),
    },
  ];

  // 可关联岗位表格列
  const availableColumns = [
    {
      title: '岗位标题',
      dataIndex: 'title',
      key: 'title',
      width: 200,
    },
    {
      title: '所属平台',
      dataIndex: 'platformName',
      key: 'platformName',
      width: 120,
    },
    {
      title: '分类',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 120,
    },
    {
      title: '薪资',
      key: 'salary',
      width: 150,
      render: (_: any, record: Job) => {
        const { salary } = record;
        const typeMap: Record<string, string> = {
          hourly: '时薪',
          daily: '日薪',
          monthly: '月薪',
          fixed: '固定',
        };
        return `${salary.min}-${salary.max}元/${typeMap[salary.type] || ''}`;
      },
    },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Space>
          <span>选择回传配置:</span>
          <Select
            placeholder="请选择回传配置"
            style={{ width: 300 }}
            value={selectedConfigId}
            onChange={(value) => {
              setSelectedConfigId(value);
              setSelectedJobIds([]);
            }}
          >
            {callbackConfigs.map((config) => (
              <Select.Option key={config.id} value={config.id}>
                {config.name} ({config.platformName})
              </Select.Option>
            ))}
          </Select>
        </Space>
      </Card>

      {selectedConfig && (
        <>
          <Card
            title={
              <Title level={5} style={{ margin: 0 }}>
                已关联岗位 ({alreadyBoundJobs.length})
              </Title>
            }
            style={{ marginBottom: 16 }}
          >
            <Table
              columns={boundColumns}
              dataSource={alreadyBoundJobs}
              rowKey="id"
              scroll={{ x: 800 }}
              pagination={{
                pageSize: 5,
                showTotal: (total) => `共 ${total} 条`,
              }}
            />
          </Card>

          <Card
            title={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={5} style={{ margin: 0 }}>
                  可关联岗位 ({availableJobs.length})
                </Title>
                <Button
                  type="primary"
                  disabled={selectedJobIds.length === 0}
                  onClick={handleBindJobs}
                >
                  关联选中岗位 ({selectedJobIds.length})
                </Button>
              </div>
            }
          >
            <Table
              columns={availableColumns}
              dataSource={availableJobs}
              rowKey="id"
              rowSelection={{
                selectedRowKeys: selectedJobIds,
                onChange: (selectedKeys) => setSelectedJobIds(selectedKeys as string[]),
              }}
              scroll={{ x: 800 }}
              pagination={{
                pageSize: 10,
                showTotal: (total) => `共 ${total} 条`,
              }}
            />
          </Card>
        </>
      )}

      {!selectedConfig && (
        <Card>
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
            请先选择一个回传配置
          </div>
        </Card>
      )}
    </div>
  );
};

export default CallbackBindingPage;
