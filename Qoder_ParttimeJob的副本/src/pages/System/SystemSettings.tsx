import React, { useState } from 'react';
import { Card, Form, Input, Switch, InputNumber, Select, Button, Upload, message, Row, Col } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

const SystemSettingsPage: React.FC = () => {
  const [basicForm] = Form.useForm();
  const [auditForm] = Form.useForm();
  const [syncForm] = Form.useForm();
  const [notificationForm] = Form.useForm();

  const [loading, setLoading] = useState(false);

  // 初始化表单值
  useState(() => {
    basicForm.setFieldsValue({
      siteName: '今日好活',
      siteDescription: '专业的兼职招聘信息聚合平台',
    });

    auditForm.setFieldsValue({
      autoApprove: false,
      auditTimeout: 24,
      requireKeywordsFilter: true,
    });

    syncForm.setFieldsValue({
      globalSyncEnabled: true,
      defaultSyncInterval: '0 */2 * * *',
      maxRetryCount: 3,
    });

    notificationForm.setFieldsValue({
      emailNotification: true,
      notificationEmail: 'admin@jinrihaohuo.com',
    });
  });

  // 保存所有设置
  const handleSaveAll = async () => {
    try {
      setLoading(true);

      // 验证所有表单
      await Promise.all([
        basicForm.validateFields(),
        auditForm.validateFields(),
        syncForm.validateFields(),
        notificationForm.validateFields(),
      ]);

      // 模拟保存操作
      await new Promise((resolve) => setTimeout(resolve, 1000));

      message.success('设置已保存');
    } catch (error) {
      console.error('表单验证失败:', error);
      message.error('请检查表单填写是否正确');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Row gutter={[16, 16]}>
        {/* 基本设置 */}
        <Col span={24}>
          <Card title="基本设置">
            <Form form={basicForm} layout="vertical">
              <Form.Item
                label="站点名称"
                name="siteName"
                rules={[{ required: true, message: '请输入站点名称' }]}
              >
                <Input placeholder="请输入站点名称" />
              </Form.Item>

              <Form.Item label="站点描述" name="siteDescription">
                <Input.TextArea rows={3} placeholder="请输入站点描述" />
              </Form.Item>

              <Form.Item label="站点Logo" name="logo">
                <Upload
                  listType="picture"
                  maxCount={1}
                  beforeUpload={() => {
                    message.info('Logo上传功能暂未实现');
                    return false;
                  }}
                >
                  <Button icon={<UploadOutlined />}>上传Logo</Button>
                </Upload>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* 岗位审核设置 */}
        <Col span={24}>
          <Card title="岗位审核设置">
            <Form form={auditForm} layout="vertical">
              <Form.Item
                label="自动审核通过"
                name="autoApprove"
                valuePropName="checked"
                tooltip="开启后,新岗位将自动审核通过"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>

              <Form.Item
                label="审核超时时间(小时)"
                name="auditTimeout"
                tooltip="超过该时间未审核的岗位将自动提醒"
              >
                <InputNumber min={1} max={168} style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                label="启用关键词过滤"
                name="requireKeywordsFilter"
                valuePropName="checked"
                tooltip="开启后,包含违规关键词的岗位将被自动拦截"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* 同步设置 */}
        <Col span={24}>
          <Card title="同步设置">
            <Form form={syncForm} layout="vertical">
              <Form.Item
                label="全局同步开关"
                name="globalSyncEnabled"
                valuePropName="checked"
                tooltip="关闭后,所有平台的自动同步将停止"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>

              <Form.Item
                label="默认同步间隔"
                name="defaultSyncInterval"
                tooltip="Cron表达式,例如: 0 */2 * * * 表示每2小时同步一次"
              >
                <Select>
                  <Select.Option value="0 */1 * * *">每1小时</Select.Option>
                  <Select.Option value="0 */2 * * *">每2小时</Select.Option>
                  <Select.Option value="0 */4 * * *">每4小时</Select.Option>
                  <Select.Option value="0 */6 * * *">每6小时</Select.Option>
                  <Select.Option value="0 0 * * *">每天</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="最大重试次数"
                name="maxRetryCount"
                tooltip="同步失败时的最大重试次数"
              >
                <InputNumber min={0} max={10} style={{ width: '100%' }} />
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* 通知设置 */}
        <Col span={24}>
          <Card title="通知设置">
            <Form form={notificationForm} layout="vertical">
              <Form.Item
                label="邮件通知"
                name="emailNotification"
                valuePropName="checked"
                tooltip="开启后,重要事件将通过邮件通知"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>

              <Form.Item
                label="通知邮箱"
                name="notificationEmail"
                rules={[
                  { required: true, message: '请输入通知邮箱' },
                  { type: 'email', message: '请输入有效的邮箱地址' },
                ]}
              >
                <Input placeholder="请输入通知邮箱" />
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>

      {/* 保存按钮 */}
      <Card style={{ marginTop: 16, textAlign: 'center' }}>
        <Button type="primary" size="large" loading={loading} onClick={handleSaveAll}>
          保存设置
        </Button>
      </Card>
    </div>
  );
};

export default SystemSettingsPage;
