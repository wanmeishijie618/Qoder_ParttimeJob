import React, { useState } from 'react';
import {
  Card,
  Button,
  Table,
  Select,
  Space,
  Modal,
  Form,
  Input,
  Switch,
  InputNumber,
  Tag,
  Progress,
  message,
  Popconfirm,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { callbackConfigs } from '@/mocks/data/callbacks';
import { platforms } from '@/mocks/data/platforms';
import type { CallbackConfig } from '@/types/callback';

const CallbackConfigPage: React.FC = () => {
  const [data, setData] = useState<CallbackConfig[]>(callbackConfigs);
  const [filteredData, setFilteredData] = useState<CallbackConfig[]>(callbackConfigs);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CallbackConfig | null>(null);
  const [form] = Form.useForm();

  // 搜索条件
  const [searchPlatform, setSearchPlatform] = useState<string | undefined>(undefined);
  const [searchStatus, setSearchStatus] = useState<string | undefined>(undefined);

  // 处理搜索
  const handleSearch = () => {
    let filtered = [...data];

    if (searchPlatform) {
      filtered = filtered.filter((item) => item.platformId === searchPlatform);
    }

    if (searchStatus) {
      filtered = filtered.filter((item) => item.status === searchStatus);
    }

    setFilteredData(filtered);
  };

  // 重置搜索
  const handleReset = () => {
    setSearchPlatform(undefined);
    setSearchStatus(undefined);
    setFilteredData(data);
  };

  // 打开新增/编辑弹窗
  const handleOpenModal = (record?: CallbackConfig) => {
    setEditingRecord(record || null);
    if (record) {
      form.setFieldsValue(record);
    } else {
      form.resetFields();
    }
    setModalVisible(true);
  };

  // 关闭弹窗
  const handleCloseModal = () => {
    setModalVisible(false);
    setEditingRecord(null);
    form.resetFields();
  };

  // 保存配置
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const platform = platforms.find((p) => p.id === values.platformId);

      if (editingRecord) {
        // 编辑
        const updated = data.map((item) =>
          item.id === editingRecord.id
            ? {
                ...item,
                ...values,
                platformName: platform?.name,
                updatedAt: new Date().toISOString(),
              }
            : item
        );
        setData(updated);
        setFilteredData(updated);
        message.success('配置已更新');
      } else {
        // 新增
        const newConfig: CallbackConfig = {
          id: `cb-${Date.now()}`,
          ...values,
          platformName: platform?.name,
          boundJobCount: 0,
          stats: {
            totalCalls: 0,
            successCalls: 0,
            failedCalls: 0,
            avgResponseTime: 0,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        const updated = [...data, newConfig];
        setData(updated);
        setFilteredData(updated);
        message.success('配置已添加');
      }

      handleCloseModal();
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  // 删除配置
  const handleDelete = (id: string) => {
    const updated = data.filter((item) => item.id !== id);
    setData(updated);
    setFilteredData(updated);
    message.success('配置已删除');
  };

  // 切换状态
  const handleStatusChange = (id: string, status: 'active' | 'inactive') => {
    const updated = data.map((item) =>
      item.id === id ? { ...item, status, updatedAt: new Date().toISOString() } : item
    );
    setData(updated);
    setFilteredData(updated);
    message.success(status === 'active' ? '配置已启用' : '配置已停用');
  };

  // 表格列定义
  const columns = [
    {
      title: '配置名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: '关联平台',
      dataIndex: 'platformName',
      key: 'platformName',
      width: 120,
    },
    {
      title: '回传URL',
      dataIndex: 'callbackUrl',
      key: 'callbackUrl',
      ellipsis: true,
    },
    {
      title: '请求方式',
      dataIndex: 'method',
      key: 'method',
      width: 100,
      render: (method: string) => (
        <Tag color={method === 'POST' ? 'blue' : 'green'}>{method}</Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string, record: CallbackConfig) => (
        <Switch
          checked={status === 'active'}
          onChange={(checked) =>
            handleStatusChange(record.id, checked ? 'active' : 'inactive')
          }
        />
      ),
    },
    {
      title: '成功率',
      key: 'successRate',
      width: 150,
      render: (_: any, record: CallbackConfig) => {
        const rate =
          record.stats.totalCalls > 0
            ? ((record.stats.successCalls / record.stats.totalCalls) * 100).toFixed(1)
            : '0.0';
        return <Progress percent={parseFloat(rate)} size="small" />;
      },
    },
    {
      title: '总调用次数',
      dataIndex: ['stats', 'totalCalls'],
      key: 'totalCalls',
      width: 120,
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (_: any, record: CallbackConfig) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleOpenModal(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除此配置吗?"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" size="small" danger>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Select
            placeholder="选择平台"
            style={{ width: 150 }}
            allowClear
            value={searchPlatform}
            onChange={setSearchPlatform}
          >
            {platforms.map((p) => (
              <Select.Option key={p.id} value={p.id}>
                {p.name}
              </Select.Option>
            ))}
          </Select>
          <Select
            placeholder="选择状态"
            style={{ width: 120 }}
            allowClear
            value={searchStatus}
            onChange={setSearchStatus}
          >
            <Select.Option value="active">已启用</Select.Option>
            <Select.Option value="inactive">已停用</Select.Option>
          </Select>
          <Button type="primary" onClick={handleSearch}>
            查询
          </Button>
          <Button onClick={handleReset}>重置</Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
            新增配置
          </Button>
        </Space>
      </Card>

      <Card title="回传配置">
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          scroll={{ x: 1200 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      <Modal
        title={editingRecord ? '编辑配置' : '新增配置'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={handleCloseModal}
        width={700}
        okText="保存"
        cancelText="取消"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 20 }}>
          <Form.Item
            label="配置名称"
            name="name"
            rules={[{ required: true, message: '请输入配置名称' }]}
          >
            <Input placeholder="请输入配置名称" />
          </Form.Item>

          <Form.Item
            label="关联平台"
            name="platformId"
            rules={[{ required: true, message: '请选择关联平台' }]}
          >
            <Select placeholder="请选择关联平台">
              {platforms.map((p) => (
                <Select.Option key={p.id} value={p.id}>
                  {p.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="回传URL"
            name="callbackUrl"
            rules={[
              { required: true, message: '请输入回传URL' },
              { type: 'url', message: '请输入有效的URL' },
            ]}
          >
            <Input placeholder="https://api.example.com/callback" />
          </Form.Item>

          <Form.Item
            label="请求方式"
            name="method"
            rules={[{ required: true, message: '请选择请求方式' }]}
            initialValue="POST"
          >
            <Select>
              <Select.Option value="POST">POST</Select.Option>
              <Select.Option value="GET">GET</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="状态" name="status" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="启用" unCheckedChildren="停用" />
          </Form.Item>

          <Form.Item label="重试配置">
            <Form.Item
              name={['retryConfig', 'enabled']}
              valuePropName="checked"
              initialValue={true}
              style={{ display: 'inline-block', marginBottom: 0 }}
            >
              <Switch checkedChildren="启用重试" unCheckedChildren="禁用重试" />
            </Form.Item>
          </Form.Item>

          <Form.Item
            label="最大重试次数"
            name={['retryConfig', 'maxRetries']}
            initialValue={3}
          >
            <InputNumber min={0} max={10} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="重试间隔(毫秒)"
            name={['retryConfig', 'retryInterval']}
            initialValue={5000}
          >
            <InputNumber min={1000} max={60000} step={1000} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CallbackConfigPage;
