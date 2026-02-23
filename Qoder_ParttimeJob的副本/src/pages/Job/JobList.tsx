import React, { useState, useMemo } from 'react';
import {
  Card,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Table,
  Space,
  Tag,
  Drawer,
  Descriptions,
  Popconfirm,
  message,
  Row,
  Col,
} from 'antd';
import type { TableColumnsType, TableProps } from 'antd';
import dayjs from 'dayjs';
import { jobs as mockJobs } from '@/mocks/data/jobs';
import { platforms } from '@/mocks/data/platforms';
import type { Job } from '@/types/job';
import { JOB_STATUS_MAP, SALARY_TYPE_MAP } from '@/utils/constants';

const { RangePicker } = DatePicker;

const JobList: React.FC = () => {
  const [form] = Form.useForm();
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [detailVisible, setDetailVisible] = useState(false);
  const [currentJob, setCurrentJob] = useState<Job | null>(null);
  const [searchParams, setSearchParams] = useState<any>({});

  // 格式化薪资显示
  const formatSalary = (salary: Job['salary']) => {
    const typeLabel = SALARY_TYPE_MAP[salary.type];
    const unit =
      typeLabel === '时薪'
        ? '时'
        : typeLabel === '日薪'
        ? '天'
        : typeLabel === '月薪'
        ? '月'
        : '单';
    return `${salary.min}-${salary.max}元/${unit}`;
  };

  // 过滤后的岗位列表
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (searchParams.title && !job.title.includes(searchParams.title)) {
        return false;
      }
      if (searchParams.platformId && job.platformId !== searchParams.platformId) {
        return false;
      }
      if (searchParams.status && job.status !== searchParams.status) {
        return false;
      }
      if (searchParams.categoryId && job.categoryId !== searchParams.categoryId) {
        return false;
      }
      if (searchParams.dateRange && searchParams.dateRange.length === 2) {
        const publishedAt = dayjs(job.publishedAt);
        if (
          publishedAt.isBefore(searchParams.dateRange[0], 'day') ||
          publishedAt.isAfter(searchParams.dateRange[1], 'day')
        ) {
          return false;
        }
      }
      return true;
    });
  }, [jobs, searchParams]);

  // 处理查询
  const handleSearch = () => {
    const values = form.getFieldsValue();
    setSearchParams(values);
  };

  // 处理重置
  const handleReset = () => {
    form.resetFields();
    setSearchParams({});
  };

  // 查看详情
  const handleViewDetail = (job: Job) => {
    setCurrentJob(job);
    setDetailVisible(true);
  };

  // 上线/下线
  const handleToggleStatus = (job: Job) => {
    const newStatus = job.status === 'offline' ? 'approved' : 'offline';
    setJobs((prev) =>
      prev.map((item) =>
        item.id === job.id ? { ...item, status: newStatus } : item
      )
    );
    message.success(`已${newStatus === 'offline' ? '下线' : '上线'}`);
  };

  // 删除
  const handleDelete = (id: string) => {
    setJobs((prev) => prev.filter((item) => item.id !== id));
    message.success('删除成功');
  };

  // 批量通过
  const handleBatchApprove = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要操作的岗位');
      return;
    }
    setJobs((prev) =>
      prev.map((item) =>
        selectedRowKeys.includes(item.id) ? { ...item, status: 'approved' } : item
      )
    );
    setSelectedRowKeys([]);
    message.success('批量通过成功');
  };

  // 批量下线
  const handleBatchOffline = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要操作的岗位');
      return;
    }
    setJobs((prev) =>
      prev.map((item) =>
        selectedRowKeys.includes(item.id) ? { ...item, status: 'offline' } : item
      )
    );
    setSelectedRowKeys([]);
    message.success('批量下线成功');
  };

  const columns: TableColumnsType<Job> = [
    {
      title: '岗位标题',
      dataIndex: 'title',
      key: 'title',
      width: 200,
      render: (text: string, record: Job) => (
        <a onClick={() => handleViewDetail(record)}>{text}</a>
      ),
    },
    {
      title: '来源平台',
      dataIndex: 'platformName',
      key: 'platformName',
      width: 120,
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: '分类',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 120,
    },
    {
      title: '薪资',
      dataIndex: 'salary',
      key: 'salary',
      width: 150,
      render: (salary: Job['salary']) => formatSalary(salary),
    },
    {
      title: '工作地点',
      dataIndex: 'location',
      key: 'location',
      width: 120,
      render: (location: Job['location']) => location.city,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: Job['status']) => {
        const config = JOB_STATUS_MAP[status];
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '浏览/申请',
      key: 'stats',
      width: 100,
      render: (_: any, record: Job) => (
        <span>
          {record.viewCount}/{record.applyCount}
        </span>
      ),
    },
    {
      title: '发布时间',
      dataIndex: 'publishedAt',
      key: 'publishedAt',
      width: 180,
      render: (text: string) => dayjs(text).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_: any, record: Job) => (
        <Space size="small">
          <Button type="link" size="small" onClick={() => handleViewDetail(record)}>
            查看
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => handleToggleStatus(record)}
          >
            {record.status === 'offline' ? '上线' : '下线'}
          </Button>
          <Popconfirm
            title="确认删除?"
            onConfirm={() => handleDelete(record.id)}
            okText="确认"
            cancelText="取消"
          >
            <Button type="link" danger size="small">
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const rowSelection: TableProps<Job>['rowSelection'] = {
    selectedRowKeys,
    onChange: (selectedKeys) => setSelectedRowKeys(selectedKeys),
  };

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item label="岗位名称" name="title">
                <Input placeholder="请输入岗位名称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="来源平台" name="platformId">
                <Select placeholder="请选择来源平台" allowClear>
                  {platforms.map((platform) => (
                    <Select.Option key={platform.id} value={platform.id}>
                      {platform.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="岗位状态" name="status">
                <Select placeholder="请选择岗位状态" allowClear>
                  <Select.Option value="pending">待审核</Select.Option>
                  <Select.Option value="approved">已上线</Select.Option>
                  <Select.Option value="rejected">已驳回</Select.Option>
                  <Select.Option value="offline">已下线</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="分类" name="categoryId">
                <Select placeholder="请选择分类" allowClear>
                  {/* 这里可以从categories数据中生成选项 */}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="发布时间" name="dateRange">
                <RangePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12} style={{ display: 'flex', alignItems: 'flex-end' }}>
              <Form.Item style={{ marginBottom: 0 }}>
                <Space>
                  <Button type="primary" onClick={handleSearch}>
                    查询
                  </Button>
                  <Button onClick={handleReset}>重置</Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      <Card>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <div>
            共 <strong>{filteredJobs.length}</strong> 条记录
          </div>
          <Space>
            <Button onClick={handleBatchApprove}>批量通过</Button>
            <Button onClick={handleBatchOffline}>批量下线</Button>
          </Space>
        </div>
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={filteredJobs}
          rowKey="id"
          scroll={{ x: 1400 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      <Drawer
        title="岗位详情"
        width={720}
        open={detailVisible}
        onClose={() => setDetailVisible(false)}
      >
        {currentJob && (
          <>
            <Descriptions column={2} bordered>
              <Descriptions.Item label="岗位标题" span={2}>
                {currentJob.title}
              </Descriptions.Item>
              <Descriptions.Item label="来源平台">
                {currentJob.platformName}
              </Descriptions.Item>
              <Descriptions.Item label="平台岗位ID">
                {currentJob.platformJobId}
              </Descriptions.Item>
              <Descriptions.Item label="分类">
                {currentJob.categoryName}
              </Descriptions.Item>
              <Descriptions.Item label="状态">
                <Tag color={JOB_STATUS_MAP[currentJob.status].color}>
                  {JOB_STATUS_MAP[currentJob.status].text}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="薪资" span={2}>
                {formatSalary(currentJob.salary)}
              </Descriptions.Item>
              <Descriptions.Item label="工作地点" span={2}>
                {currentJob.location.province} {currentJob.location.city}{' '}
                {currentJob.location.district} {currentJob.location.address}
              </Descriptions.Item>
              <Descriptions.Item label="岗位描述" span={2}>
                {currentJob.description}
              </Descriptions.Item>
              <Descriptions.Item label="岗位要求" span={2}>
                {currentJob.requirements.map((req, index) => (
                  <div key={index}>• {req}</div>
                ))}
              </Descriptions.Item>
              <Descriptions.Item label="岗位福利" span={2}>
                {currentJob.benefits.map((benefit, index) => (
                  <div key={index}>• {benefit}</div>
                ))}
              </Descriptions.Item>
              <Descriptions.Item label="联系人">
                {currentJob.contact.name}
              </Descriptions.Item>
              <Descriptions.Item label="联系电话">
                {currentJob.contact.phone}
              </Descriptions.Item>
              {currentJob.contact.wechat && (
                <Descriptions.Item label="微信" span={2}>
                  {currentJob.contact.wechat}
                </Descriptions.Item>
              )}
              <Descriptions.Item label="浏览量">
                {currentJob.viewCount}
              </Descriptions.Item>
              <Descriptions.Item label="申请量">
                {currentJob.applyCount}
              </Descriptions.Item>
              <Descriptions.Item label="标签" span={2}>
                <Space wrap>
                  {currentJob.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="发布时间">
                {dayjs(currentJob.publishedAt).format('YYYY-MM-DD HH:mm:ss')}
              </Descriptions.Item>
              <Descriptions.Item label="更新时间">
                {dayjs(currentJob.updatedAt).format('YYYY-MM-DD HH:mm:ss')}
              </Descriptions.Item>
            </Descriptions>
          </>
        )}
      </Drawer>
    </div>
  );
};

export default JobList;
