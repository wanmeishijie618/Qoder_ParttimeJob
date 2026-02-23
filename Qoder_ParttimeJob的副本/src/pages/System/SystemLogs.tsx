import React, { useState } from 'react';
import { Card, Table, Select, Input, DatePicker, Space, Button, Tag } from 'antd';
import dayjs from 'dayjs';
import { operationLogs } from '@/mocks/data/users';
import type { OperationLog } from '@/types/user';

const { RangePicker } = DatePicker;

const SystemLogsPage: React.FC = () => {
  const [filteredData, setFilteredData] = useState<OperationLog[]>(operationLogs);
  const [searchUser, setSearchUser] = useState<string>('');
  const [searchModule, setSearchModule] = useState<string | undefined>(undefined);
  const [searchAction, setSearchAction] = useState<string | undefined>(undefined);
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null);

  // 处理搜索
  const handleSearch = () => {
    let filtered = [...operationLogs];

    if (searchUser.trim()) {
      filtered = filtered.filter((item) =>
        item.username.toLowerCase().includes(searchUser.toLowerCase())
      );
    }

    if (searchModule) {
      filtered = filtered.filter((item) => item.module.includes(searchModule));
    }

    if (searchAction) {
      filtered = filtered.filter((item) => item.action.includes(searchAction));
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
    setSearchUser('');
    setSearchModule(undefined);
    setSearchAction(undefined);
    setDateRange(null);
    setFilteredData(operationLogs);
  };

  // 表格列定义
  const columns = [
    {
      title: '操作人',
      dataIndex: 'username',
      key: 'username',
      width: 120,
    },
    {
      title: '模块',
      dataIndex: 'module',
      key: 'module',
      width: 120,
      render: (module: string) => {
        const colorMap: Record<string, string> = {
          平台管理: 'blue',
          职位管理: 'green',
          回调配置: 'orange',
          用户管理: 'purple',
          系统设置: 'red',
        };
        return <Tag color={colorMap[module] || 'default'}>{module}</Tag>;
      },
    },
    {
      title: '操作类型',
      dataIndex: 'action',
      key: 'action',
      width: 120,
      render: (action: string) => {
        const colorMap: Record<string, string> = {
          登录: 'blue',
          创建: 'green',
          编辑: 'orange',
          删除: 'red',
          审核通过: 'green',
          审核拒绝: 'red',
          同步数据: 'cyan',
        };
        return <Tag color={colorMap[action] || 'default'}>{action}</Tag>;
      },
    },
    {
      title: '操作描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'IP地址',
      dataIndex: 'ip',
      key: 'ip',
      width: 150,
    },
    {
      title: '操作时间',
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
          <Input
            placeholder="搜索操作人"
            style={{ width: 150 }}
            allowClear
            value={searchUser}
            onChange={(e) => setSearchUser(e.target.value)}
          />
          <Select
            placeholder="选择模块"
            style={{ width: 150 }}
            allowClear
            value={searchModule}
            onChange={setSearchModule}
          >
            <Select.Option value="平台管理">平台管理</Select.Option>
            <Select.Option value="职位管理">职位管理</Select.Option>
            <Select.Option value="回调配置">回调配置</Select.Option>
            <Select.Option value="用户管理">用户管理</Select.Option>
            <Select.Option value="系统设置">系统设置</Select.Option>
          </Select>
          <Select
            placeholder="选择操作类型"
            style={{ width: 150 }}
            allowClear
            value={searchAction}
            onChange={setSearchAction}
          >
            <Select.Option value="登录">登录</Select.Option>
            <Select.Option value="创建">创建</Select.Option>
            <Select.Option value="编辑">编辑</Select.Option>
            <Select.Option value="删除">删除</Select.Option>
            <Select.Option value="审核">审核</Select.Option>
            <Select.Option value="同步">同步</Select.Option>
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

      <Card title="操作日志">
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
    </div>
  );
};

export default SystemLogsPage;
