import React, { useState } from 'react';
import {
  Card,
  Button,
  Table,
  Space,
  Modal,
  Form,
  Input,
  Select,
  Switch,
  message,
  Popconfirm,
  Tag,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { users, roles } from '@/mocks/data/users';
import type { User } from '@/types/user';
import dayjs from 'dayjs';

const SystemAccountPage: React.FC = () => {
  const [data, setData] = useState<User[]>(users);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<User | null>(null);
  const [form] = Form.useForm();

  // 打开新增/编辑弹窗
  const handleOpenModal = (record?: User) => {
    setEditingRecord(record || null);
    if (record) {
      form.setFieldsValue({
        username: record.username,
        realName: record.realName,
        email: record.email,
        phone: record.phone,
        roleId: record.roleId,
        status: record.status === 'active',
      });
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

  // 保存账号
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const role = roles.find((r) => r.id === values.roleId);

      if (editingRecord) {
        // 编辑
        const updated = data.map((item) =>
          item.id === editingRecord.id
            ? {
                ...item,
                username: values.username,
                realName: values.realName,
                email: values.email,
                phone: values.phone,
                roleId: values.roleId,
                roleName: role?.name,
                status: values.status ? 'active' as const : 'inactive' as const,
                updatedAt: new Date().toISOString(),
              }
            : item
        );
        setData(updated);
        message.success('账号已更新');
      } else {
        // 新增
        const newUser: User = {
          id: `user-${Date.now()}`,
          username: values.username,
          realName: values.realName,
          email: values.email,
          phone: values.phone,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${values.username}`,
          roleId: values.roleId,
          roleName: role?.name,
          status: values.status ? 'active' : 'inactive',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setData([...data, newUser]);
        message.success('账号已添加');
      }

      handleCloseModal();
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  // 删除账号
  const handleDelete = (id: string) => {
    setData(data.filter((item) => item.id !== id));
    message.success('账号已删除');
  };

  // 切换状态
  const handleStatusChange = (id: string, status: 'active' | 'inactive') => {
    const updated = data.map((item) =>
      item.id === id ? { ...item, status, updatedAt: new Date().toISOString() } : item
    );
    setData(updated);
    message.success(status === 'active' ? '账号已启用' : '账号已停用');
  };

  // 表格列定义
  const columns = [
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
      width: 120,
    },
    {
      title: '真实姓名',
      dataIndex: 'realName',
      key: 'realName',
      width: 100,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 200,
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
      width: 130,
    },
    {
      title: '角色',
      dataIndex: 'roleName',
      key: 'roleName',
      width: 120,
      render: (roleName: string) => {
        const colorMap: Record<string, string> = {
          超级管理员: 'red',
          运营管理员: 'blue',
          审核专员: 'green',
        };
        return <Tag color={colorMap[roleName] || 'default'}>{roleName}</Tag>;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string, record: User) => (
        <Switch
          checked={status === 'active'}
          onChange={(checked) => handleStatusChange(record.id, checked ? 'active' : 'inactive')}
        />
      ),
    },
    {
      title: '最后登录时间',
      dataIndex: 'lastLoginAt',
      key: 'lastLoginAt',
      width: 180,
      render: (date?: string) => (date ? dayjs(date).format('YYYY-MM-DD HH:mm:ss') : '-'),
    },
    {
      title: '最后登录IP',
      dataIndex: 'lastLoginIp',
      key: 'lastLoginIp',
      width: 140,
      render: (ip?: string) => ip || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (_: any, record: User) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleOpenModal(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除此账号吗?"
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
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          新增账号
        </Button>
      </Card>

      <Card title="账号管理">
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          scroll={{ x: 1400 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      <Modal
        title={editingRecord ? '编辑账号' : '新增账号'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={handleCloseModal}
        width={600}
        okText="保存"
        cancelText="取消"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 20 }}>
          <Form.Item
            label="用户名"
            name="username"
            rules={[
              { required: true, message: '请输入用户名' },
              { min: 3, message: '用户名至少3个字符' },
            ]}
          >
            <Input placeholder="请输入用户名" disabled={!!editingRecord} />
          </Form.Item>

          <Form.Item
            label="真实姓名"
            name="realName"
            rules={[{ required: true, message: '请输入真实姓名' }]}
          >
            <Input placeholder="请输入真实姓名" />
          </Form.Item>

          <Form.Item
            label="邮箱"
            name="email"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item
            label="手机号"
            name="phone"
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' },
            ]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>

          <Form.Item
            label="角色"
            name="roleId"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select placeholder="请选择角色">
              {roles.map((role) => (
                <Select.Option key={role.id} value={role.id}>
                  {role.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label="状态" name="status" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="启用" unCheckedChildren="停用" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SystemAccountPage;
