import React, { useState, useMemo } from 'react';
import { Card, Table, Space, Button, Popconfirm, Modal, Input, message, Badge, Tag } from 'antd';
import type { TableColumnsType } from 'antd';
import dayjs from 'dayjs';
import { jobs as mockJobs } from '@/mocks/data/jobs';
import type { Job } from '@/types/job';
import { SALARY_TYPE_MAP } from '@/utils/constants';

const { TextArea } = Input;

const JobAudit: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [currentJob, setCurrentJob] = useState<Job | null>(null);
  const [rejectRemark, setRejectRemark] = useState('');

  // 只显示待审核的岗位
  const pendingJobs = useMemo(() => {
    return jobs.filter((job) => job.status === 'pending');
  }, [jobs]);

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

  // 通过审核
  const handleApprove = (job: Job) => {
    setJobs((prev) =>
      prev.map((item) =>
        item.id === job.id ? { ...item, status: 'approved' } : item
      )
    );
    message.success(`已通过岗位"${job.title}"的审核`);
  };

  // 打开驳回弹窗
  const handleOpenReject = (job: Job) => {
    setCurrentJob(job);
    setRejectModalVisible(true);
    setRejectRemark('');
  };

  // 确认驳回
  const handleReject = () => {
    if (!rejectRemark.trim()) {
      message.warning('请输入驳回原因');
      return;
    }
    if (currentJob) {
      setJobs((prev) =>
        prev.map((item) =>
          item.id === currentJob.id
            ? { ...item, status: 'rejected', auditRemark: rejectRemark }
            : item
        )
      );
      message.success(`已驳回岗位"${currentJob.title}"`);
      setRejectModalVisible(false);
      setCurrentJob(null);
      setRejectRemark('');
    }
  };

  const columns: TableColumnsType<Job> = [
    {
      title: '岗位标题',
      dataIndex: 'title',
      key: 'title',
      width: 200,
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
      title: '联系人',
      dataIndex: 'contact',
      key: 'contact',
      width: 100,
      render: (contact: Job['contact']) => contact.name,
    },
    {
      title: '联系电话',
      dataIndex: 'contact',
      key: 'phone',
      width: 130,
      render: (contact: Job['contact']) => contact.phone,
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
      width: 150,
      fixed: 'right',
      render: (_: any, record: Job) => (
        <Space size="small">
          <Popconfirm
            title="确认通过该岗位审核?"
            onConfirm={() => handleApprove(record)}
            okText="确认"
            cancelText="取消"
          >
            <Button type="primary" size="small">
              通过
            </Button>
          </Popconfirm>
          <Button danger size="small" onClick={() => handleOpenReject(record)}>
            驳回
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Space>
            <span>待审核岗位:</span>
            <Badge count={pendingJobs.length} showZero style={{ backgroundColor: '#faad14' }} />
          </Space>
        </div>
        <Table
          columns={columns}
          dataSource={pendingJobs}
          rowKey="id"
          scroll={{ x: 1200 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条待审核`,
          }}
        />
      </Card>

      <Modal
        title="驳回岗位"
        open={rejectModalVisible}
        onOk={handleReject}
        onCancel={() => {
          setRejectModalVisible(false);
          setCurrentJob(null);
          setRejectRemark('');
        }}
        okText="确认驳回"
        cancelText="取消"
      >
        <div style={{ marginBottom: 16 }}>
          <strong>岗位:</strong> {currentJob?.title}
        </div>
        <TextArea
          rows={4}
          placeholder="请输入驳回原因..."
          value={rejectRemark}
          onChange={(e) => setRejectRemark(e.target.value)}
          maxLength={200}
          showCount
        />
      </Modal>
    </div>
  );
};

export default JobAudit;
