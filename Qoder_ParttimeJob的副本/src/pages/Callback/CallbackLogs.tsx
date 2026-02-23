import React, { useState, useMemo } from 'react';
import { Card, Table, Select, DatePicker, Space, Button, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { CallbackLog } from '@/types/callback';
import { platforms } from '@/mocks/data/platforms';

const { RangePicker } = DatePicker;
const { Paragraph } = Typography;

const CallbackLogsPage: React.FC = () => {
  // 生成模拟日志数据
  const mockLogs: CallbackLog[] = useMemo(
    () => [
      {
        id: 'log-1',
        configId: 'cb-1',
        configName: '兼职猫职位回传配置',
        jobId: 'job-1',
        jobTitle: '周末商场促销员',
        platformId: 'plat-1',
        platformName: '兼职猫',
        requestData: JSON.stringify(
          {
            platform: 'jinrihaohuo',
            job_id: 'job-1',
            applicant: { name: '张三', phone: '13800138001', wechat: 'zhangsan' },
            apply_time: '2026-02-23T10:30:00+08:00',
            status: 'submitted',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, message: 'success', data: { id: 'apply-001' } }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 235,
        retryCount: 0,
        createdAt: '2026-02-23T10:30:15+08:00',
      },
      {
        id: 'log-2',
        configId: 'cb-2',
        configName: '斗米求职者信息回调',
        jobId: 'job-6',
        jobTitle: '外卖骑手(兼职)',
        platformId: 'plat-2',
        platformName: '斗米兼职',
        requestData: JSON.stringify(
          {
            source: 'jinrihaohuo',
            parttime_id: 'job-6',
            applicant_name: '李四',
            mobile: '13900139002',
            created_at: '2026-02-23T09:45:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, msg: '接收成功', apply_id: 'ap-12345' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 312,
        retryCount: 0,
        createdAt: '2026-02-23T09:45:20+08:00',
      },
      {
        id: 'log-3',
        configId: 'cb-3',
        configName: '青团社应聘数据同步',
        jobId: 'job-3',
        jobTitle: '家教-高中数学',
        platformId: 'plat-3',
        platformName: '青团社',
        requestData: JSON.stringify(
          {
            jobId: 'job-3',
            userName: '王五',
            userPhone: '13700137003',
            wechatId: 'wangwu123',
            applyTimestamp: '2026-02-23T08:20:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ success: false, error: 'timeout', message: '请求超时' }, null, 2),
        status: 'failed',
        statusCode: 500,
        errorMessage: '请求超时',
        responseTime: 10000,
        retryCount: 2,
        createdAt: '2026-02-23T08:20:30+08:00',
      },
      {
        id: 'log-4',
        configId: 'cb-1',
        configName: '兼职猫职位回传配置',
        jobId: 'job-5',
        jobTitle: '传单派发员',
        platformId: 'plat-1',
        platformName: '兼职猫',
        requestData: JSON.stringify(
          {
            platform: 'jinrihaohuo',
            job_id: 'job-5',
            applicant: { name: '赵六', phone: '13600136004', wechat: 'zhaoliu' },
            apply_time: '2026-02-23T07:15:00+08:00',
            status: 'submitted',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, message: 'success', data: { id: 'apply-002' } }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 198,
        retryCount: 0,
        createdAt: '2026-02-23T07:15:12+08:00',
      },
      {
        id: 'log-5',
        configId: 'cb-4',
        configName: '口袋兼职应聘通知回调',
        jobId: 'job-2',
        jobTitle: '线上客服(在家可做)',
        platformId: 'plat-4',
        platformName: '口袋兼职',
        requestData: JSON.stringify(
          {
            id: 'job-2',
            name: '孙七',
            tel: '13500135005',
            time: '2026-02-22T16:30:00+08:00',
            source: 'jinrihaohuo',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, msg: 'ok' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 265,
        retryCount: 0,
        createdAt: '2026-02-22T16:30:08+08:00',
      },
      {
        id: 'log-6',
        configId: 'cb-5',
        configName: '探鹿平台投递信息推送',
        jobId: 'job-9',
        jobTitle: '活动执行人员',
        platformId: 'plat-5',
        platformName: '探鹿兼职',
        requestData: JSON.stringify(
          {
            job_no: 'job-9',
            candidate_name: '周八',
            contact_phone: '13400134006',
            wechat_no: 'zhouba',
            submit_time: '2026-02-22T15:00:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ success: true, id: 'tl-apply-789' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 189,
        retryCount: 0,
        createdAt: '2026-02-22T15:00:11+08:00',
      },
      {
        id: 'log-7',
        configId: 'cb-2',
        configName: '斗米求职者信息回调',
        jobId: 'job-4',
        jobTitle: 'KTV服务员',
        platformId: 'plat-2',
        platformName: '斗米兼职',
        requestData: JSON.stringify(
          {
            source: 'jinrihaohuo',
            parttime_id: 'job-4',
            applicant_name: '吴九',
            mobile: '13300133007',
            created_at: '2026-02-22T14:10:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 400, msg: '参数错误', error: 'invalid mobile format' }, null, 2),
        status: 'failed',
        statusCode: 400,
        errorMessage: '参数错误',
        responseTime: 124,
        retryCount: 0,
        createdAt: '2026-02-22T14:10:05+08:00',
      },
      {
        id: 'log-8',
        configId: 'cb-3',
        configName: '青团社应聘数据同步',
        jobId: 'job-8',
        jobTitle: '翻译兼职(英语)',
        platformId: 'plat-3',
        platformName: '青团社',
        requestData: JSON.stringify(
          {
            jobId: 'job-8',
            userName: '郑十',
            userPhone: '13200132008',
            wechatId: 'zhengshi',
            applyTimestamp: '2026-02-22T13:30:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ success: true, application_id: 'qts-123456' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 176,
        retryCount: 0,
        createdAt: '2026-02-22T13:30:09+08:00',
      },
      {
        id: 'log-9',
        configId: 'cb-1',
        configName: '兼职猫职位回传配置',
        jobId: 'job-7',
        jobTitle: '电商美工设计',
        platformId: 'plat-1',
        platformName: '兼职猫',
        requestData: JSON.stringify(
          {
            platform: 'jinrihaohuo',
            job_id: 'job-7',
            applicant: { name: '冯十一', phone: '13100131009', wechat: 'fengshiyi' },
            apply_time: '2026-02-22T11:50:00+08:00',
            status: 'submitted',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, message: 'success', data: { id: 'apply-003' } }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 245,
        retryCount: 0,
        createdAt: '2026-02-22T11:50:18+08:00',
      },
      {
        id: 'log-10',
        configId: 'cb-4',
        configName: '口袋兼职应聘通知回调',
        jobId: 'job-10',
        jobTitle: '短视频拍摄助理',
        platformId: 'plat-4',
        platformName: '口袋兼职',
        requestData: JSON.stringify(
          {
            id: 'job-10',
            name: '陈十二',
            tel: '13000130010',
            time: '2026-02-22T10:20:00+08:00',
            source: 'jinrihaohuo',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 503, msg: 'Service Unavailable' }, null, 2),
        status: 'failed',
        statusCode: 503,
        errorMessage: '服务不可用',
        responseTime: 5000,
        retryCount: 3,
        createdAt: '2026-02-22T10:20:20+08:00',
      },
      {
        id: 'log-11',
        configId: 'cb-5',
        configName: '探鹿平台投递信息推送',
        jobId: 'job-14',
        jobTitle: '展会礼仪',
        platformId: 'plat-5',
        platformName: '探鹿兼职',
        requestData: JSON.stringify(
          {
            job_no: 'job-14',
            candidate_name: '楚十三',
            contact_phone: '15900159011',
            wechat_no: 'chushisan',
            submit_time: '2026-02-21T17:40:00+08:00',
            salary_expect: '300-500',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ success: true, id: 'tl-apply-890' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 198,
        retryCount: 0,
        createdAt: '2026-02-21T17:40:12+08:00',
      },
      {
        id: 'log-12',
        configId: 'cb-2',
        configName: '斗米求职者信息回调',
        jobId: 'job-16',
        jobTitle: '火锅店服务员',
        platformId: 'plat-2',
        platformName: '斗米兼职',
        requestData: JSON.stringify(
          {
            source: 'jinrihaohuo',
            parttime_id: 'job-16',
            applicant_name: '魏十四',
            mobile: '15800158012',
            created_at: '2026-02-21T16:15:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, msg: '接收成功', apply_id: 'ap-12346' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 298,
        retryCount: 0,
        createdAt: '2026-02-21T16:15:14+08:00',
      },
      {
        id: 'log-13',
        configId: 'cb-3',
        configName: '青团社应聘数据同步',
        jobId: 'job-18',
        jobTitle: '培训机构助教',
        platformId: 'plat-3',
        platformName: '青团社',
        requestData: JSON.stringify(
          {
            jobId: 'job-18',
            userName: '蒋十五',
            userPhone: '15700157013',
            wechatId: 'jiangshiwu',
            applyTimestamp: '2026-02-21T14:50:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ success: true, application_id: 'qts-123457' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 167,
        retryCount: 0,
        createdAt: '2026-02-21T14:50:08+08:00',
      },
      {
        id: 'log-14',
        configId: 'cb-1',
        configName: '兼职猫职位回传配置',
        jobId: 'job-12',
        jobTitle: '咖啡店服务员',
        platformId: 'plat-1',
        platformName: '兼职猫',
        requestData: JSON.stringify(
          {
            platform: 'jinrihaohuo',
            job_id: 'job-12',
            applicant: { name: '沈十六', phone: '15600156014', wechat: 'shenshiliu' },
            apply_time: '2026-02-21T13:20:00+08:00',
            status: 'submitted',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, message: 'success', data: { id: 'apply-004' } }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 223,
        retryCount: 0,
        createdAt: '2026-02-21T13:20:11+08:00',
      },
      {
        id: 'log-15',
        configId: 'cb-4',
        configName: '口袋兼职应聘通知回调',
        jobId: 'job-15',
        jobTitle: '数据标注员',
        platformId: 'plat-4',
        platformName: '口袋兼职',
        requestData: JSON.stringify(
          {
            id: 'job-15',
            name: '韩十七',
            tel: '15500155015',
            time: '2026-02-21T11:30:00+08:00',
            source: 'jinrihaohuo',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, msg: 'ok' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 278,
        retryCount: 0,
        createdAt: '2026-02-21T11:30:09+08:00',
      },
      {
        id: 'log-16',
        configId: 'cb-5',
        configName: '探鹿平台投递信息推送',
        jobId: 'job-9',
        jobTitle: '活动执行人员',
        platformId: 'plat-5',
        platformName: '探鹿兼职',
        requestData: JSON.stringify(
          {
            job_no: 'job-9',
            candidate_name: '杨十八',
            contact_phone: '15400154016',
            wechat_no: 'yangshiba',
            submit_time: '2026-02-21T09:45:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ success: false, error: 'duplicate application' }, null, 2),
        status: 'failed',
        statusCode: 409,
        errorMessage: '重复申请',
        responseTime: 156,
        retryCount: 0,
        createdAt: '2026-02-21T09:45:08+08:00',
      },
      {
        id: 'log-17',
        configId: 'cb-2',
        configName: '斗米求职者信息回调',
        jobId: 'job-17',
        jobTitle: '电话销售(兼职)',
        platformId: 'plat-2',
        platformName: '斗米兼职',
        requestData: JSON.stringify(
          {
            source: 'jinrihaohuo',
            parttime_id: 'job-17',
            applicant_name: '朱十九',
            mobile: '15300153017',
            created_at: '2026-02-20T18:20:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, msg: '接收成功', apply_id: 'ap-12347' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 287,
        retryCount: 0,
        createdAt: '2026-02-20T18:20:13+08:00',
      },
      {
        id: 'log-18',
        configId: 'cb-3',
        configName: '青团社应聘数据同步',
        jobId: 'job-3',
        jobTitle: '家教-高中数学',
        platformId: 'plat-3',
        platformName: '青团社',
        requestData: JSON.stringify(
          {
            jobId: 'job-3',
            userName: '秦二十',
            userPhone: '15200152018',
            wechatId: 'qinershi',
            applyTimestamp: '2026-02-20T16:40:00+08:00',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ success: true, application_id: 'qts-123458' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 192,
        retryCount: 0,
        createdAt: '2026-02-20T16:40:10+08:00',
      },
      {
        id: 'log-19',
        configId: 'cb-1',
        configName: '兼职猫职位回传配置',
        jobId: 'job-19',
        jobTitle: '文案编辑',
        platformId: 'plat-1',
        platformName: '兼职猫',
        requestData: JSON.stringify(
          {
            platform: 'jinrihaohuo',
            job_id: 'job-19',
            applicant: { name: '尤廿一', phone: '15100151019', wechat: 'younianyī' },
            apply_time: '2026-02-20T14:50:00+08:00',
            status: 'submitted',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 500, message: 'Internal Server Error' }, null, 2),
        status: 'failed',
        statusCode: 500,
        errorMessage: '服务器内部错误',
        responseTime: 3000,
        retryCount: 3,
        createdAt: '2026-02-20T14:50:25+08:00',
      },
      {
        id: 'log-20',
        configId: 'cb-4',
        configName: '口袋兼职应聘通知回调',
        jobId: 'job-23',
        jobTitle: '网店客服',
        platformId: 'plat-4',
        platformName: '口袋兼职',
        requestData: JSON.stringify(
          {
            id: 'job-23',
            name: '许廿二',
            tel: '15000150020',
            time: '2026-02-20T13:15:00+08:00',
            source: 'jinrihaohuo',
          },
          null,
          2
        ),
        responseData: JSON.stringify({ code: 200, msg: 'ok' }, null, 2),
        status: 'success',
        statusCode: 200,
        responseTime: 256,
        retryCount: 0,
        createdAt: '2026-02-20T13:15:11+08:00',
      },
    ],
    []
  );

  const [filteredData, setFilteredData] = useState<CallbackLog[]>(mockLogs);
  const [searchPlatform, setSearchPlatform] = useState<string | undefined>(undefined);
  const [searchStatus, setSearchStatus] = useState<string | undefined>(undefined);
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null);

  // 处理搜索
  const handleSearch = () => {
    let filtered = [...mockLogs];

    if (searchPlatform) {
      filtered = filtered.filter((item) => item.platformId === searchPlatform);
    }

    if (searchStatus) {
      filtered = filtered.filter((item) => item.status === searchStatus);
    }

    if (dateRange && dateRange[0] && dateRange[1]) {
      const start = dateRange[0].startOf('day');
      const end = dateRange[1].endOf('day');
      filtered = filtered.filter((item) => {
        const created = dayjs(item.createdAt);
        return created.isAfter(start) && created.isBefore(end);
      });
    }

    setFilteredData(filtered);
  };

  // 重置搜索
  const handleReset = () => {
    setSearchPlatform(undefined);
    setSearchStatus(undefined);
    setDateRange(null);
    setFilteredData(mockLogs);
  };

  // 表格列定义
  const columns = [
    {
      title: '配置名称',
      dataIndex: 'configName',
      key: 'configName',
      width: 200,
    },
    {
      title: '关联平台',
      dataIndex: 'platformName',
      key: 'platformName',
      width: 120,
    },
    {
      title: '岗位',
      dataIndex: 'jobTitle',
      key: 'jobTitle',
      width: 180,
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={status === 'success' ? 'green' : 'red'}>
          {status === 'success' ? '成功' : '失败'}
        </Tag>
      ),
    },
    {
      title: '状态码',
      dataIndex: 'statusCode',
      key: 'statusCode',
      width: 100,
    },
    {
      title: '响应时间',
      dataIndex: 'responseTime',
      key: 'responseTime',
      width: 120,
      render: (time: number) => `${time} ms`,
    },
    {
      title: '重试次数',
      dataIndex: 'retryCount',
      key: 'retryCount',
      width: 100,
    },
    {
      title: '时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm:ss'),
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
            <Select.Option value="success">成功</Select.Option>
            <Select.Option value="failed">失败</Select.Option>
          </Select>
          <RangePicker
            style={{ width: 280 }}
            placeholder={['开始时间', '结束时间']}
            value={dateRange}
            onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)}
          />
          <Button type="primary" onClick={handleSearch}>
            查询
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </Space>
      </Card>

      <Card title="回传日志">
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          expandable={{
            expandedRowRender: (record) => (
              <div style={{ padding: '12px 0' }}>
                <div style={{ marginBottom: 16 }}>
                  <strong>请求数据:</strong>
                  <Paragraph
                    code
                    copyable
                    style={{
                      marginTop: 8,
                      backgroundColor: '#f5f5f5',
                      padding: 12,
                      borderRadius: 4,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-all',
                    }}
                  >
                    {record.requestData}
                  </Paragraph>
                </div>
                <div>
                  <strong>响应数据:</strong>
                  <Paragraph
                    code
                    copyable
                    style={{
                      marginTop: 8,
                      backgroundColor: '#f5f5f5',
                      padding: 12,
                      borderRadius: 4,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-all',
                    }}
                  >
                    {record.responseData}
                  </Paragraph>
                </div>
                {record.errorMessage && (
                  <div style={{ marginTop: 16 }}>
                    <strong>错误信息:</strong>
                    <Tag color="red" style={{ marginLeft: 8 }}>
                      {record.errorMessage}
                    </Tag>
                  </div>
                )}
              </div>
            ),
          }}
          scroll={{ x: 1200 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>
    </div>
  );
};

export default CallbackLogsPage;
