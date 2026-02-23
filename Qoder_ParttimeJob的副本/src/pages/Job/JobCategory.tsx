import React, { useState } from 'react';
import {
  Card,
  Tree,
  Row,
  Col,
  Button,
  Space,
  Descriptions,
  Tag,
  Form,
  Input,
  InputNumber,
  Select,
  Modal,
  Popconfirm,
  message,
} from 'antd';
import type { DataNode } from 'antd/es/tree';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { categories as mockCategories } from '@/mocks/data/categories';
import type { JobCategory } from '@/types/job';

const JobCategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<JobCategory[]>(mockCategories);
  const [selectedCategory, setSelectedCategory] = useState<JobCategory | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'add' | 'edit'>('add');
  const [parentId, setParentId] = useState<string | null>(null);
  const [form] = Form.useForm();

  // 转换分类数据为Tree组件所需格式
  const convertToTreeData = (items: JobCategory[]): DataNode[] => {
    return items.map((item) => ({
      key: item.id,
      title: (
        <Space>
          <span>{item.name}</span>
          <Tag color="blue">{item.jobCount}</Tag>
        </Space>
      ),
      children: item.children ? convertToTreeData(item.children) : undefined,
    }));
  };

  const treeData = convertToTreeData(categories);

  // 查找分类
  const findCategory = (
    items: JobCategory[],
    id: string
  ): JobCategory | undefined => {
    for (const item of items) {
      if (item.id === id) return item;
      if (item.children) {
        const found = findCategory(item.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  // 选择分类
  const handleSelect = (selectedKeys: React.Key[]) => {
    if (selectedKeys.length > 0) {
      const category = findCategory(categories, selectedKeys[0] as string);
      setSelectedCategory(category || null);
    }
  };

  // 打开新增弹窗
  const handleAdd = (parent?: JobCategory) => {
    setModalType('add');
    setParentId(parent?.id || null);
    setModalVisible(true);
    form.resetFields();
    if (parent) {
      form.setFieldsValue({ parentId: parent.id });
    }
  };

  // 打开编辑弹窗
  const handleEdit = (category: JobCategory) => {
    setModalType('edit');
    setModalVisible(true);
    form.setFieldsValue({
      name: category.name,
      parentId: category.parentId,
      sort: category.sort,
      status: category.status,
    });
  };

  // 删除分类
  const handleDelete = (category: JobCategory) => {
    if (category.children && category.children.length > 0) {
      message.error('该分类下有子分类,无法删除');
      return;
    }
    if (category.jobCount > 0) {
      message.error('该分类下有岗位,无法删除');
      return;
    }

    const deleteFromTree = (items: JobCategory[]): JobCategory[] => {
      return items
        .filter((item) => item.id !== category.id)
        .map((item) => ({
          ...item,
          children: item.children ? deleteFromTree(item.children) : undefined,
        }));
    };

    setCategories(deleteFromTree(categories));
    if (selectedCategory?.id === category.id) {
      setSelectedCategory(null);
    }
    message.success('删除成功');
  };

  // 保存分类
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      
      if (modalType === 'add') {
        const newCategory: JobCategory = {
          id: `cat-${Date.now()}`,
          name: values.name,
          parentId: values.parentId || null,
          sort: values.sort || 1,
          status: values.status || 'active',
          jobCount: 0,
        };

        if (values.parentId) {
          // 添加子分类
          const addToTree = (items: JobCategory[]): JobCategory[] => {
            return items.map((item) => {
              if (item.id === values.parentId) {
                return {
                  ...item,
                  children: [...(item.children || []), newCategory],
                };
              }
              if (item.children) {
                return {
                  ...item,
                  children: addToTree(item.children),
                };
              }
              return item;
            });
          };
          setCategories(addToTree(categories));
        } else {
          // 添加一级分类
          setCategories([...categories, newCategory]);
        }
        message.success('新增成功');
      } else {
        // 编辑分类
        if (selectedCategory) {
          const updateTree = (items: JobCategory[]): JobCategory[] => {
            return items.map((item) => {
              if (item.id === selectedCategory.id) {
                return {
                  ...item,
                  name: values.name,
                  sort: values.sort,
                  status: values.status,
                };
              }
              if (item.children) {
                return {
                  ...item,
                  children: updateTree(item.children),
                };
              }
              return item;
            });
          };
          setCategories(updateTree(categories));
          setSelectedCategory({
            ...selectedCategory,
            name: values.name,
            sort: values.sort,
            status: values.status,
          });
          message.success('编辑成功');
        }
      }

      setModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // 获取所有一级分类
  const getTopLevelCategories = () => {
    return categories.map((cat) => ({
      label: cat.name,
      value: cat.id,
    }));
  };

  return (
    <div>
      <Row gutter={16}>
        <Col span={8}>
          <Card
            title="分类列表"
            extra={
              <Button
                type="primary"
                icon={<PlusOutlined />}
                size="small"
                onClick={() => handleAdd()}
              >
                新增一级分类
              </Button>
            }
          >
            <Tree
              treeData={treeData}
              onSelect={handleSelect}
              showLine
              defaultExpandAll
            />
          </Card>
        </Col>
        <Col span={16}>
          <Card title="分类详情">
            {selectedCategory ? (
              <>
                <Descriptions column={2} bordered>
                  <Descriptions.Item label="分类名称">
                    {selectedCategory.name}
                  </Descriptions.Item>
                  <Descriptions.Item label="父级分类">
                    {selectedCategory.parentId
                      ? findCategory(categories, selectedCategory.parentId)?.name
                      : '无(一级分类)'}
                  </Descriptions.Item>
                  <Descriptions.Item label="状态">
                    <Tag color={selectedCategory.status === 'active' ? 'success' : 'default'}>
                      {selectedCategory.status === 'active' ? '启用' : '禁用'}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="岗位数量">
                    {selectedCategory.jobCount}
                  </Descriptions.Item>
                  <Descriptions.Item label="排序" span={2}>
                    {selectedCategory.sort}
                  </Descriptions.Item>
                </Descriptions>
                <div style={{ marginTop: 16 }}>
                  <Space>
                    <Button
                      type="primary"
                      icon={<EditOutlined />}
                      onClick={() => handleEdit(selectedCategory)}
                    >
                      编辑
                    </Button>
                    {!selectedCategory.parentId && (
                      <Button
                        icon={<PlusOutlined />}
                        onClick={() => handleAdd(selectedCategory)}
                      >
                        新增子分类
                      </Button>
                    )}
                    <Popconfirm
                      title="确认删除该分类?"
                      onConfirm={() => handleDelete(selectedCategory)}
                      okText="确认"
                      cancelText="取消"
                    >
                      <Button danger icon={<DeleteOutlined />}>
                        删除
                      </Button>
                    </Popconfirm>
                  </Space>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
                请从左侧选择一个分类查看详情
              </div>
            )}
          </Card>
        </Col>
      </Row>

      <Modal
        title={modalType === 'add' ? '新增分类' : '编辑分类'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        okText="确定"
        cancelText="取消"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 24 }}>
          <Form.Item
            label="分类名称"
            name="name"
            rules={[{ required: true, message: '请输入分类名称' }]}
          >
            <Input placeholder="请输入分类名称" />
          </Form.Item>
          {modalType === 'add' && !parentId && (
            <Form.Item label="父级分类" name="parentId">
              <Select placeholder="请选择父级分类(不选则为一级分类)" allowClear>
                {getTopLevelCategories().map((cat) => (
                  <Select.Option key={cat.value} value={cat.value}>
                    {cat.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          )}
          <Form.Item
            label="排序"
            name="sort"
            rules={[{ required: true, message: '请输入排序' }]}
            initialValue={1}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            label="状态"
            name="status"
            rules={[{ required: true, message: '请选择状态' }]}
            initialValue="active"
          >
            <Select>
              <Select.Option value="active">启用</Select.Option>
              <Select.Option value="inactive">禁用</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default JobCategoryPage;
