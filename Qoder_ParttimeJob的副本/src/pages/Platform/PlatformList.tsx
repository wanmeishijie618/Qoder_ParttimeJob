import React, { useState, useMemo } from 'react';
import {
  Card,
  Table,
  Button,
  Space,
  Input,
  Select,
  Avatar,
  Tag,
  Switch,
  Popconfirm,
  Modal,
  Form,
  message,
  Drawer,
  Descriptions,
  Tooltip,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  ReloadOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { platforms as initialPlatforms } from '@/mocks/data/platforms';
import { PLATFORM_STATUS_MAP, SYNC_STATUS_MAP } from '@/utils/constants';
import type { Platform, SyncHistory } from '@/types/platform';
import type { ColumnsType } from 'antd/es/table';

const PlatformList: React.FC = () => {
  const [platforms, setPlatforms] = useState<Platform[]>(initialPlatforms);
  const [searchName, setSearchName] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [editingPlatform, setEditingPlatform] = useState<Platform | null>(null);
  const [viewingPlatform, setViewingPlatform] = useState<Platform | null>(null);
  const [form] = Form.useForm();

  // 筛选数据
  const filteredData = useMemo(() => {
    return platforms.filter((platform) => {
      const matchName = platform.name.toLowerCase().includes(searchName.toLowerCase());
      const matchStatus = statusFilter === 'all' || platform.status === statusFilter;
      return matchName && matchStatus;
    });
  }, [platforms, searchName, statusFilter]);

  // 打开新增/编辑弹窗
  const handleOpenModal = (platform?: Platform) => {
    if (platform) {
      setEditingPlatform(platform);
      form.setFieldsValue({
        name: platform.name,
        description: platform.description,
        endpoint: platform.apiConfig.endpoint,
        authType: platform.apiConfig.authType,
        apiKey: platform.apiConfig.apiKey,
        frequency: platform.syncConfig.frequency,
        status: platform.status === 'active',
      });
    } else {
      setEditingPlatform(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  // 处理表单提交
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      
      if (editingPlatform) {
        // 编辑
        setPlatforms((prev) =>
          prev.map((p) =>
            p.id === editingPlatform.id
              ? {
                  ...p,
                  name: values.name,
                  description: values.description,
                  status: values.status ? 'active' : 'inactive',
                  apiConfig: {
                    ...p.apiConfig,
                    endpoint: values.endpoint,
                    authType: values.authType,
                    apiKey: values.apiKey,
                  },
                  syncConfig: {
                    ...p.syncConfig,
                    frequency: values.frequency,
                  },
                  updatedAt: new Date().toISOString(),
                }
              : p
          )
        );
        message.success('平台信息已更新');
      } else {
        // 新增
        const newPlatform: Platform = {
          id: `plat-${Date.now()}`,
          name: values.name,
          logo: `https://via.placeholder.com/100x100?text=${encodeURIComponent(values.name)}`,
          description: values.description,
          status: values.status ? 'active' : 'inactive',
          apiConfig: {
            endpoint: values.endpoint,
            authType: values.authType,
            apiKey: values.apiKey,
            headers: {
              'Content-Type': 'application/json',
            },
          },
          syncConfig: {
            frequency: values.frequency,
            fieldMapping: {
              id: 'id',
              title: 'title',
              description: 'description',
              salary: 'salary',
              location: 'location',
              contact: 'contact',
            },
          },
          stats: {
            totalJobs: 0,
            activeJobs: 0,
            lastSyncTime: new Date().toISOString(),
            lastSyncStatus: 'pending',
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setPlatforms((prev) => [...prev, newPlatform]);
        message.success('平台添加成功');
      }
      
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  // 切换状态
  const handleToggleStatus = (platform: Platform, checked: boolean) => {
    setPlatforms((prev) =>
      prev.map((p) =>
        p.id === platform.id
          ? {
              ...p,
              status: checked ? 'active' : 'inactive',
              updatedAt: new Date().toISOString(),
            }
          : p
      )
    );
    message.success(`平台已${checked ? '启用' : '停用'}`);
  };

  // 删除平台
  const handleDelete = (platformId: string) => {
    setPlatforms((prev) => prev.filter((p) => p.id !== platformId));
    message.success('平台已删除');
  };

  // 查看详情
  const handleViewDetail = (platform: Platform) => {
    setViewingPlatform(platform);
    setIsDetailDrawerOpen(true);
  };

  // 重置搜索
  const handleReset = () => {
    setSearchName('');
    setStatusFilter('all');
  };

  // 模拟同步历史数据
  const mockSyncHistory: SyncHistory[] = [
    {
      id: 'sync-1',
      platformId: viewingPlatform?.id || '',
      status: 'success',
      syncedJobs: 156,
      failedJobs: 0,
      duration: 12500,
      createdAt: '2026-02-23T10:30:00+08:00',
    },
    {
      id: 'sync-2',
      platformId: viewingPlatform?.id || '',
      status: 'success',
      syncedJobs: 142,
      failedJobs: 0,
      duration: 11200,
      createdAt: '2026-02-23T08:30:00+08:00',
    },
    {
      id: 'sync-3',
      platformId: viewingPlatform?.id || '',
      status: 'success',
      syncedJobs: 138,
      failedJobs: 2,
      duration: 13100,
      createdAt: '2026-02-23T06:30:00+08:00',
    },
    {
      id: 'sync-4',
      platformId: viewingPlatform?.id || '',
      status: 'failed',
      syncedJobs: 0,
      failedJobs: 150,
      duration: 2300,
      errorMessage: 'API认证失败',
      createdAt: '2026-02-23T04:30:00+08:00',
    },
    {
      id: 'sync-5',
      platformId: viewingPlatform?.id || '',
      status: 'success',
      syncedJobs: 165,
      failedJobs: 0,
      duration: 14500,
      createdAt: '2026-02-23T02:30:00+08:00',
    },
  ];

  // 表格列定义
  const columns: ColumnsType<Platform> = [
    {
      title: 'Logo',
      dataIndex: 'logo',
      key: 'logo',
      width: 80,
      render: (logo: string, record: Platform) => (
        <Avatar src={logo} alt={record.name} size={40} />
      ),
    },
    {
      title: '平台名称',
      dataIndex: 'name',
      key: 'name',
      width: 120,
    },
    {
      title: 'API地址',
      dataIndex: ['apiConfig', 'endpoint'],
      key: 'endpoint',
      width: 200,
      ellipsis: true,
      render: (endpoint: string) => (
        <Tooltip title={endpoint}>
          <span>{endpoint}</span>
        </Tooltip>
      ),
    },
    {
      title: '同步频率',
      dataIndex: ['syncConfig', 'frequency'],
      key: 'frequency',
      width: 120,
      render: (frequency: string) => {
        const frequencyMap: Record<string, string> = {
          '0 */2 * * *': '每2小时',
          '0 */3 * * *': '每3小时',
          '0 0,6,12,18 * * *': '每天4次',
          '0 1,7,13,19 * * *': '每天4次',
          '0 2,8,14,20 * * *': '每天4次',
          '0 0,8,16 * * *': '每天3次',
        };
        return frequencyMap[frequency] || frequency;
      },
    },
    {
      title: '总岗位数',
      dataIndex: ['stats', 'totalJobs'],
      key: 'totalJobs',
      width: 100,
      render: (count: number) => count.toLocaleString(),
    },
    {
      title: '在线岗位数',
      dataIndex: ['stats', 'activeJobs'],
      key: 'activeJobs',
      width: 110,
      render: (count: number) => count.toLocaleString(),
    },
    {
      title: '最后同步时间',
      dataIndex: ['stats', 'lastSyncTime'],
      key: 'lastSyncTime',
      width: 180,
      render: (time: string) => dayjs(time).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '同步状态',
      dataIndex: ['stats', 'lastSyncStatus'],
      key: 'syncStatus',
      width: 100,
      render: (status: 'success' | 'failed' | 'pending') => {
        const statusConfig = SYNC_STATUS_MAP[status];
        return <Tag color={statusConfig.color}>{statusConfig.text}</Tag>;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: 'active' | 'inactive', record: Platform) => (
        <Popconfirm
          title={`确认${status === 'active' ? '停用' : '启用'}该平台?`}
          onConfirm={() => handleToggleStatus(record, status !== 'active')}
          okText="确认"
          cancelText="取消"
        >
          <Switch checked={status === 'active'} />
        </Popconfirm>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_, record: Platform) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetail(record)}
          >
            查看详情
          </Button>
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除该平台?"
            description="删除后将无法恢复"
            onConfirm={() => handleDelete(record.id)}
            okText="确认"
            cancelText="取消"
          >
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // 同步历史表格列
  const syncHistoryColumns: ColumnsType<SyncHistory> = [
    {
      title: '同步时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time: string) => dayjs(time).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: 'success' | 'failed') => {
        const statusConfig = SYNC_STATUS_MAP[status];
        return <Tag color={statusConfig.color}>{statusConfig.text}</Tag>;
      },
    },
    {
      title: '成功数',
      dataIndex: 'syncedJobs',
      key: 'syncedJobs',
    },
    {
      title: '失败数',
      dataIndex: 'failedJobs',
      key: 'failedJobs',
    },
    {
      title: '耗时(ms)',
      dataIndex: 'duration',
      key: 'duration',
    },
    {
      title: '错误信息',
      dataIndex: 'errorMessage',
      key: 'errorMessage',
      render: (msg?: string) => msg || '-',
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Space size="middle" wrap>
            <Input
              placeholder="平台名称"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              style={{ width: 200 }}
              prefix={<SearchOutlined />}
            />
            <Select
              placeholder="同步状态"
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 150 }}
              options={[
                { label: '全部状态', value: 'all' },
                { label: '已启用', value: 'active' },
                { label: '已停用', value: 'inactive' },
              ]}
            />
            <Button icon={<SearchOutlined />} type="primary">
              搜索
            </Button>
            <Button icon={<ReloadOutlined />} onClick={handleReset}>
              重置
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => handleOpenModal()}
            >
              新增平台
            </Button>
          </Space>
        </div>

        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          scroll={{ x: 1500 }}
          pagination={{
            total: filteredData.length,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={editingPlatform ? '编辑平台' : '新增平台'}
        open={isModalOpen}
        onOk={handleSubmit}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
        }}
        width={600}
        okText="提交"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="平台名称"
            rules={[{ required: true, message: '请输入平台名称' }]}
          >
            <Input placeholder="请输入平台名称" />
          </Form.Item>
          <Form.Item
            name="description"
            label="平台描述"
            rules={[{ required: true, message: '请输入平台描述' }]}
          >
            <Input.TextArea rows={3} placeholder="请输入平台描述" />
          </Form.Item>
          <Form.Item
            name="endpoint"
            label="API地址"
            rules={[
              { required: true, message: '请输入API地址' },
              { type: 'url', message: '请输入有效的URL' },
            ]}
          >
            <Input placeholder="https://api.example.com" />
          </Form.Item>
          <Form.Item
            name="authType"
            label="认证方式"
            rules={[{ required: true, message: '请选择认证方式' }]}
          >
            <Select
              placeholder="请选择认证方式"
              options={[
                { label: '无需认证', value: 'none' },
                { label: 'API Key', value: 'apikey' },
                { label: 'OAuth', value: 'oauth' },
              ]}
            />
          </Form.Item>
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.authType !== currentValues.authType
            }
          >
            {({ getFieldValue }) =>
              getFieldValue('authType') === 'apikey' ? (
                <Form.Item
                  name="apiKey"
                  label="API Key"
                  rules={[{ required: true, message: '请输入API Key' }]}
                >
                  <Input.Password placeholder="请输入API Key" />
                </Form.Item>
              ) : null
            }
          </Form.Item>
          <Form.Item
            name="frequency"
            label="同步频率"
            rules={[{ required: true, message: '请选择同步频率' }]}
          >
            <Select
              placeholder="请选择同步频率"
              options={[
                { label: '每2小时', value: '0 */2 * * *' },
                { label: '每3小时', value: '0 */3 * * *' },
                { label: '每6小时', value: '0 */6 * * *' },
                { label: '每8小时', value: '0 */8 * * *' },
                { label: '每天3次', value: '0 0,8,16 * * *' },
              ]}
            />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="启用" unCheckedChildren="停用" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 详情抽屉 */}
      <Drawer
        title="平台详情"
        placement="right"
        width={720}
        onClose={() => setIsDetailDrawerOpen(false)}
        open={isDetailDrawerOpen}
      >
        {viewingPlatform && (
          <>
            <Descriptions title="基本信息" column={2} bordered>
              <Descriptions.Item label="平台名称" span={2}>
                {viewingPlatform.name}
              </Descriptions.Item>
              <Descriptions.Item label="平台描述" span={2}>
                {viewingPlatform.description}
              </Descriptions.Item>
              <Descriptions.Item label="状态">
                <Tag color={PLATFORM_STATUS_MAP[viewingPlatform.status].color}>
                  {PLATFORM_STATUS_MAP[viewingPlatform.status].text}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">
                {dayjs(viewingPlatform.createdAt).format('YYYY-MM-DD HH:mm:ss')}
              </Descriptions.Item>
            </Descriptions>

            <Descriptions title="API配置" column={2} bordered style={{ marginTop: 24 }}>
              <Descriptions.Item label="API地址" span={2}>
                {viewingPlatform.apiConfig.endpoint}
              </Descriptions.Item>
              <Descriptions.Item label="认证方式">
                {viewingPlatform.apiConfig.authType.toUpperCase()}
              </Descriptions.Item>
              {viewingPlatform.apiConfig.apiKey && (
                <Descriptions.Item label="API Key">
                  {viewingPlatform.apiConfig.apiKey.substring(0, 10)}***
                </Descriptions.Item>
              )}
            </Descriptions>

            <Descriptions title="同步配置" column={2} bordered style={{ marginTop: 24 }}>
              <Descriptions.Item label="同步频率">
                {viewingPlatform.syncConfig.frequency}
              </Descriptions.Item>
              <Descriptions.Item label="最后同步时间">
                {dayjs(viewingPlatform.stats.lastSyncTime).format('YYYY-MM-DD HH:mm:ss')}
              </Descriptions.Item>
            </Descriptions>

            <Descriptions title="统计信息" column={2} bordered style={{ marginTop: 24 }}>
              <Descriptions.Item label="总岗位数">
                {viewingPlatform.stats.totalJobs.toLocaleString()}
              </Descriptions.Item>
              <Descriptions.Item label="在线岗位数">
                {viewingPlatform.stats.activeJobs.toLocaleString()}
              </Descriptions.Item>
              <Descriptions.Item label="同步状态" span={2}>
                <Tag color={SYNC_STATUS_MAP[viewingPlatform.stats.lastSyncStatus].color}>
                  {SYNC_STATUS_MAP[viewingPlatform.stats.lastSyncStatus].text}
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            <div style={{ marginTop: 24 }}>
              <h3>同步历史</h3>
              <Table
                columns={syncHistoryColumns}
                dataSource={mockSyncHistory}
                rowKey="id"
                pagination={false}
                size="small"
              />
            </div>
          </>
        )}
      </Drawer>
    </div>
  );
};

export default PlatformList;
