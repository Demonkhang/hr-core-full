import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Spin } from 'antd';
import { setAccessToken, setRefreshToken } from '@/store/tokenManager';
import { AppLayout } from '@/components/Layout/AppLayout';
import { ProtectedRoute } from '@/components/Common/ProtectedRoute';
import { PermissionRoute } from '@/components/Common/PermissionRoute';
import { ErrorBoundary } from '@/components/Common/ErrorBoundary';
import { LoginPage } from '@/pages/LoginPage';

const Dashboard = lazy(() => import('@/pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const SchedulePage = lazy(() => import('@/pages/Schedules/SchedulePage').then((m) => ({ default: m.SchedulePage })));
const EmployeeSchedulePage = lazy(() => import('@/pages/Schedules/EmployeeSchedulePage').then((m) => ({ default: m.EmployeeSchedulePage })));
const ScheduleApproval = lazy(() => import('@/pages/Schedules/ScheduleApproval').then((m) => ({ default: m.ScheduleApproval })));
const ShiftTemplateList = lazy(() => import('@/pages/ShiftTemplates/ShiftTemplateList').then((m) => ({ default: m.ShiftTemplateList })));
const LeaveRegistrationList = lazy(() => import('@/pages/LeaveRegistrations/LeaveRegistrationList').then((m) => ({ default: m.LeaveRegistrationList })));
const OvertimeRegistrationList = lazy(() => import('@/pages/OvertimeRegistrations/OvertimeRegistrationList').then((m) => ({ default: m.OvertimeRegistrationList })));
const OvertimeHistory = lazy(() => import('@/pages/OvertimeRegistrations/OvertimeHistory').then((m) => ({ default: m.OvertimeHistory })));
const OvertimeStatistics = lazy(() => import('@/pages/OvertimeRegistrations/OvertimeStatistics').then((m) => ({ default: m.OvertimeStatistics })));
const MeetingList = lazy(() => import('@/pages/Meetings/MeetingList').then((m) => ({ default: m.MeetingList })));
const MeetingHistory = lazy(() => import('@/pages/Meetings/MeetingHistory').then((m) => ({ default: m.MeetingHistory })));
const LeaveHistory = lazy(() => import('@/pages/LeaveRegistrations/LeaveHistory').then((m) => ({ default: m.LeaveHistory })));
const LeaveStatistics = lazy(() => import('@/pages/LeaveRegistrations/LeaveStatistics').then((m) => ({ default: m.LeaveStatistics })));
const MonthlyReport = lazy(() => import('@/pages/Reports/MonthlyReport').then((m) => ({ default: m.MonthlyReport })));
const DepartmentScheduleReport = lazy(() => import('@/pages/Reports/DepartmentScheduleReport').then((m) => ({ default: m.DepartmentScheduleReport })));
const PermissionManagement = lazy(() => import('@/pages/Permissions/PermissionManagement').then((m) => ({ default: m.PermissionManagement })));
import { ROUTES } from '@/utils/constants';

function consumeSsoTokensFromUrl() {
  if (typeof window === 'undefined') return;
  const urlParams = new URLSearchParams(window.location.search);
  const ssoToken = urlParams.get('token');
  const ssoRefresh = urlParams.get('refresh_token');
  if (ssoToken) {
    setAccessToken(ssoToken);
    if (ssoRefresh) {
      setRefreshToken(ssoRefresh);
    }
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}

consumeSsoTokensFromUrl();

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    consumeSsoTokensFromUrl();
    const handleLogout = () => navigate(ROUTES.LOGIN, { replace: true });
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, [navigate]);


  return (
    <Suspense
      fallback={
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <Spin size="large" />
        </div>
      }
    >
      <Routes>
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route
        path={ROUTES.HOME}
        element={
          <ProtectedRoute>
            <AppLayout>
              <Dashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.SCHEDULES}
        element={
          <PermissionRoute permissions={['can_read_schedule']}>
            <AppLayout>
              <SchedulePage />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.SCHEDULES_BY_EMPLOYEE}
        element={
          <PermissionRoute permissions={['can_read_schedule']}>
            <AppLayout>
              <EmployeeSchedulePage />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.SCHEDULES_APPROVAL}
        element={
          <PermissionRoute permissions={['can_approve_schedule']}>
            <AppLayout>
              <ScheduleApproval />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.SHIFT_TEMPLATES}
        element={
          <PermissionRoute permissions={['can_manage_settings']}>
            <AppLayout>
              <ShiftTemplateList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.OVERTIME_REGISTRATIONS}
        element={
          <PermissionRoute permissions={['can_manage_overtime', 'can_approve_overtime']}>
            <AppLayout>
              <OvertimeRegistrationList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.OVERTIME_REGISTRATIONS_HISTORY}
        element={
          <PermissionRoute permissions={['can_manage_overtime', 'can_approve_overtime']}>
            <AppLayout>
              <OvertimeHistory />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.OVERTIME_STATISTICS}
        element={
          <PermissionRoute permissions={['can_manage_overtime', 'can_approve_overtime']}>
            <AppLayout>
              <OvertimeStatistics />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.LEAVE_REGISTRATIONS}
        element={
          <PermissionRoute permissions={['can_manage_leave', 'can_approve_leave']}>
            <AppLayout>
              <LeaveRegistrationList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.LEAVE_REGISTRATIONS_HISTORY}
        element={
          <PermissionRoute permissions={['can_manage_leave', 'can_approve_leave']}>
            <AppLayout>
              <LeaveHistory />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.LEAVE_STATISTICS}
        element={
          <PermissionRoute permissions={['can_manage_leave', 'can_approve_leave']}>
            <AppLayout>
              <LeaveStatistics />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.MEETING_SCHEDULES}
        element={
          <PermissionRoute permissions={['can_manage_meetings', 'can_approve_meetings']}>
            <AppLayout>
              <MeetingList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.MEETING_SCHEDULES_HISTORY}
        element={
          <PermissionRoute permissions={['can_manage_meetings', 'can_approve_meetings']}>
            <AppLayout>
              <MeetingHistory />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.REPORTS}
        element={
          <PermissionRoute permissions={['can_view_reports']}>
            <AppLayout>
              <MonthlyReport />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.REPORTS_DEPT_SCHEDULE}
        element={
          <PermissionRoute permissions={['can_read_schedule']}>
            <AppLayout>
              <DepartmentScheduleReport />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.PERMISSIONS}
        element={
          <PermissionRoute requireSuperAdmin={true}>
            <AppLayout>
              <PermissionManagement />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.HOME} />} />
      </Routes>
    </Suspense>
  );
}

export default App;
