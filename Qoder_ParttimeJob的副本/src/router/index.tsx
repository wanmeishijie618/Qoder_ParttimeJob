import React, { Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Spin } from 'antd';
import AdminLayout from '@/components/Layout/AdminLayout';

// 懒加载页面组件
const Dashboard = React.lazy(() => import('@/pages/Dashboard'));
const PlatformList = React.lazy(() => import('@/pages/Platform/PlatformList'));
const JobList = React.lazy(() => import('@/pages/Job/JobList'));
const JobAudit = React.lazy(() => import('@/pages/Job/JobAudit'));
const JobCategory = React.lazy(() => import('@/pages/Job/JobCategory'));
const CallbackConfig = React.lazy(() => import('@/pages/Callback/CallbackConfig'));
const CallbackLogs = React.lazy(() => import('@/pages/Callback/CallbackLogs'));
const CallbackBinding = React.lazy(() => import('@/pages/Callback/CallbackBinding'));
const SystemAccount = React.lazy(() => import('@/pages/System/SystemAccount'));
const SystemRole = React.lazy(() => import('@/pages/System/SystemRole'));
const SystemLogs = React.lazy(() => import('@/pages/System/SystemLogs'));
const SystemSettings = React.lazy(() => import('@/pages/System/SystemSettings'));

// 加载包装器
const LoadingWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense
    fallback={
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    }
  >
    {children}
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: (
          <LoadingWrapper>
            <Dashboard />
          </LoadingWrapper>
        ),
      },
      {
        path: 'platform',
        children: [
          {
            path: 'list',
            element: (
              <LoadingWrapper>
                <PlatformList />
              </LoadingWrapper>
            ),
          },
        ],
      },
      {
        path: 'job',
        children: [
          {
            path: 'list',
            element: (
              <LoadingWrapper>
                <JobList />
              </LoadingWrapper>
            ),
          },
          {
            path: 'audit',
            element: (
              <LoadingWrapper>
                <JobAudit />
              </LoadingWrapper>
            ),
          },
          {
            path: 'category',
            element: (
              <LoadingWrapper>
                <JobCategory />
              </LoadingWrapper>
            ),
          },
        ],
      },
      {
        path: 'callback',
        children: [
          {
            path: 'config',
            element: (
              <LoadingWrapper>
                <CallbackConfig />
              </LoadingWrapper>
            ),
          },
          {
            path: 'logs',
            element: (
              <LoadingWrapper>
                <CallbackLogs />
              </LoadingWrapper>
            ),
          },
          {
            path: 'binding',
            element: (
              <LoadingWrapper>
                <CallbackBinding />
              </LoadingWrapper>
            ),
          },
        ],
      },
      {
        path: 'system',
        children: [
          {
            path: 'account',
            element: (
              <LoadingWrapper>
                <SystemAccount />
              </LoadingWrapper>
            ),
          },
          {
            path: 'role',
            element: (
              <LoadingWrapper>
                <SystemRole />
              </LoadingWrapper>
            ),
          },
          {
            path: 'logs',
            element: (
              <LoadingWrapper>
                <SystemLogs />
              </LoadingWrapper>
            ),
          },
          {
            path: 'settings',
            element: (
              <LoadingWrapper>
                <SystemSettings />
              </LoadingWrapper>
            ),
          },
        ],
      },
    ],
  },
]);

export default router;
