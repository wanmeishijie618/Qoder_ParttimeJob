import React, { useState } from 'react';
import {
  Card,
  Button,
  Table,
  Space,
  Modal,
  Drawer,
  Form,
  Input,
  Tree,
  Tag,
  message,
  Popconfirm,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { roles } from '@/mocks/data/users';
import type { Role } from '@/types/user';
import type { DataNode } from 'antd/es/tree';

const SystemRolePage: React.FC = () => {
  const [data, setData] = useState<Role[]>(roles);
  const [modalVisible, setModalVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<Role | null>(null);
  const [form] = Form.useForm();
  const [permissionForm] = Form.useForm();

  // 权限树数据
  const permissionTreeData: DataNode[] = [
    {
      title: '数据看板',
      key: 'dashboard:view',
    },
    {
      title: '平台管理',
      key: 'platform',
      children: [
        { title: '查看平台', key: 'platform:view' },
        { title: '新增平台', key: 'platform:create' },
        { title: '编辑平台', key: 'platform:edit' },
        { title: '删除平台', key: 'platform:delete' },
        { title: '同步数据', key: 'platform:sync' },
      ],
    },
    {
      title: '岗位管理',
      key: 'job',
      children: [
        { title: '查看岗位', key: 'job:view' },
        { title: '新增岗位', key: 'job:create' },
        { title: '编辑岗位', key: 'job:edit' },
        { title: '删除岗位', key: 'job:delete' },
        { title: '审核岗位', key: 'job:audit' },
        { title: '岗位分类管理', key: 'job:category' },
      ],
    },
    {
      title: '回传配置',
      key: 'callback',
      children: [
        { title: '查看配置', key: 'callback:view' },
        { title: '新增配置', key: 'callback:create' },
        { title: '编辑配置', key: 'callback:edit' },
        { title: '删除配置', key: 'callback:delete' },
      ],
    },
    {
      title: '系统管理',
      key: 'system',
      children: [
        { title: '账号管理', key: 'system:account' },
        { title: '角色权限', key: 'system:role' },
        { title: '操作日志', key: 'system:logs' },
        { title: '系统设置', key: 'system:settings' },
      ],
    },
  ];

  // 打开新增角色弹窗
  const handleOpenModal = (record?: Role) => {
    setEditingRecord(record || null);
    if (record) {
      form.setFieldsValue({
        name: record.name,
        description: record.description,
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

  // 保存角色基本信息
  const handleSave = async () => {
    try {
      const values = await form.validateFields();

      if (editingRecord) {
        // 编辑
        const updated = data.map((item) =>
          item.id === editingRecord.id
            ? {
                ...item,
                name: values.name,
                description: values.description,
                updatedAt: new Date().toISOString(),
              }
            : item
        );
        setData(updated);
        message.success('角色已更新');
      } else {
        // 新增
        const newRole: Role = {
          id: `role-${Date.now()}`,
          name: values.name,
          description: values.description,
          permissions: [],
          status: 'active',
          userCount: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setData([...data, newRole]);
        message.success('角色已添加');
      }

      handleCloseModal();
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  // 打开权限编辑抽屉
  const handleOpenDrawer = (record: Role) => {
    setEditingRecord(record);
    permissionForm.setFieldsValue({
      permissions: record.permissions,
    });
    setDrawerVisible(true);
  };

  // 关闭抽屉
  const handleCloseDrawer = () => {
    setDrawerVisible(false);
    setEditingRecord(null);
    permissionForm.resetFields();
  };

  // 保存权限
  const handleSavePermissions = async () => {
    try {
      const values = await permissionForm.validateFields();

      if (editingRecord) {
        const updated = data.map((item) =>
          item.id === editingRecord.id
            ? {
                ...item,
                permissions: values.permissions,
                updatedAt: new Date().toISOString(),
              }
            : item
        );
        setData(updated);
        message.success('权限已更新');
        handleCloseDrawer();
      }
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  // 删除角色
  const handleDelete = (id: string) => {
    const role = data.find((r) => r.id === id);
    if (role && role.userCount > 0) {
      message.error('该角色下还有用户,无法删除');
      return;
    }
    setData(data.filter((item) => item.id !== id));
    message.success('角色已删除');
  };

  // 表格列定义
  const columns = [
    {
      title: '角色名称',
      dataIndex: 'name',
      key: 'name',
      width: 150,
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: '用户数',
      dataIndex: 'userCount',
      key: 'userCount',
      width: 100,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {status === 'active' ? '启用' : '停用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (date: string) => new Date(date).toLocaleString('zh-CN'),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right' as const,
      render: (_: any, record: Role) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleOpenModal(record)}>
            编辑
          </Button>
          <Button type="link" size="small" onClick={() => handleOpenDrawer(record)}>
            编辑权限
          </Button>
          <Popconfirm
            title="确定删除此角色吗?"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" size="small" danger disabled={record.userCount > 0}>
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
          新增角色
        </Button>
      </Card>

      <Card title="角色权限">
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          scroll={{ x: 1000 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      {/* 新增/编辑角色弹窗 */}
      <Modal
        title={editingRecord ? '编辑角色' : '新增角色'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={handleCloseModal}
        width={600}
        okText="保存"
        cancelText="取消"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 20 }}>
          <Form.Item
            label="角色名称"
            name="name"
            rules={[{ required: true, message: '请输入角色名称' }]}
          >
            <Input placeholder="请输入角色名称" />
          </Form.Item>

          <Form.Item
            label="角色描述"
            name="description"
            rules={[{ required: true, message: '请输入角色描述' }]}
          >
            <Input.TextArea rows={4} placeholder="请输入角色描述" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 权限编辑抽屉 */}
      <Drawer
        title={`编辑权限 - ${editingRecord?.name}`}
        placement="right"
        width={500}
        open={drawerVisible}
        onClose={handleCloseDrawer}
        extra={
          <Space>
            <Button onClick={handleCloseDrawer}>取消</Button>
            <Button type="primary" onClick={handleSavePermissions}>
              保存
            </Button>
          </Space>
        }
      >
        <Form form={permissionForm} layout="vertical">
          <Form.Item label="权限配置" name="permissions">
            <Tree
              checkable
              defaultExpandAll
              treeData={permissionTreeData}
              checkedKeys={permissionForm.getFieldValue('permissions')}
              onCheck={(checkedKeys) => {
                permissionForm.setFieldsValue({ permissions: checkedKeys as string[] });
              }}
            />
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
};

export default SystemRolePage;
