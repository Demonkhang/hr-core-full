import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Spin } from 'antd';
import { AppLayout } from '@/components/Layout/AppLayout';
import { ProtectedRoute } from '@/components/Common/ProtectedRoute';
import { PermissionRoute } from '@/components/Common/PermissionRoute';
import { LoginPage } from '@/pages/LoginPage';

const Dashboard = lazy(() => import('@/pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const EmployeeList = lazy(() => import('@/pages/Employees/EmployeeList').then((m) => ({ default: m.EmployeeList })));
const EmployeeInactiveList = lazy(() => import('@/pages/Employees/EmployeeInactiveList').then((m) => ({ default: m.EmployeeInactiveList })));
const EmployeeDetail = lazy(() => import('@/pages/Employees/EmployeeDetail').then((m) => ({ default: m.EmployeeDetail })));
const BaseSalaryConfigPage = lazy(() => import('@/pages/Settings/BaseSalaryConfigPage').then((m) => ({ default: m.BaseSalaryConfigPage })));
const DepartmentList = lazy(() => import('@/pages/Departments/DepartmentList').then((m) => ({ default: m.DepartmentList })));
const WorkplaceList = lazy(() => import('@/pages/Workplaces/WorkplaceList').then((m) => ({ default: m.WorkplaceList })));
const PositionList = lazy(() => import('@/pages/Positions/PositionList').then((m) => ({ default: m.PositionList })));
const JobPositionList = lazy(() => import('@/pages/JobPositions/JobPositionList').then((m) => ({ default: m.JobPositionList })));
const UserList = lazy(() => import('@/pages/Users/UserList').then((m) => ({ default: m.UserList })));
const WorkplaceDetail = lazy(() => import('@/pages/Workplaces/WorkplaceDetail').then((m) => ({ default: m.WorkplaceDetail })));
const AuditLogList = lazy(() => import('@/pages/Audit/AuditLogList').then((m) => ({ default: m.AuditLogList })));
const ContractList = lazy(() => import('@/pages/Contracts/ContractList').then((m) => ({ default: m.ContractList })));
const PersonnelProfileList = lazy(() => import('@/pages/PersonnelProfiles/PersonnelProfileList').then((m) => ({ default: m.PersonnelProfileList })));
const PersonnelProfileDetail = lazy(() => import('@/pages/PersonnelProfiles/PersonnelProfileDetail').then((m) => ({ default: m.PersonnelProfileDetail })));
const PersonnelAlertWorkbench = lazy(() => import('@/pages/PersonnelAlerts/PersonnelAlertWorkbench').then((m) => ({ default: m.PersonnelAlertWorkbench })));
const SpecialistMobilePortal = lazy(() => import('@/pages/MobileEss/SpecialistMobilePortal').then((m) => ({ default: m.SpecialistMobilePortal })));
const SystemUserGuidePage = lazy(() => import('@/pages/UserGuide/SystemUserGuidePage').then((m) => ({ default: m.SystemUserGuidePage })));



import { ROUTES } from '@/utils/constants';
import { setAccessToken, setRefreshToken } from '@/store/tokenManager';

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
        path={ROUTES.EMPLOYEES}
        element={
          <ProtectedRoute>
            <AppLayout>
              <EmployeeList />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.EMPLOYEES_INACTIVE}
        element={
          <PermissionRoute permissions={['can_manage_employees']}>
            <AppLayout>
              <EmployeeInactiveList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.EMPLOYEE_DETAIL(':id')}
        element={
          <ProtectedRoute>
            <AppLayout>
              <EmployeeDetail />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.CONTRACTS}
        element={
          <PermissionRoute permissions={['can_manage_employees']}>
            <AppLayout>
              <ContractList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.BASE_SALARY_CONFIG}

        element={
          <PermissionRoute permissions={['can_manage_settings']}>
            <AppLayout>
              <BaseSalaryConfigPage />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.DEPARTMENTS}
        element={
          <PermissionRoute permissions={['can_manage_settings']}>
            <AppLayout>
              <DepartmentList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.POSITIONS}
        element={
          <PermissionRoute permissions={['can_manage_settings']}>
            <AppLayout>
              <PositionList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.JOB_POSITIONS}
        element={
          <PermissionRoute permissions={['can_manage_settings']}>
            <AppLayout>
              <JobPositionList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.WORKPLACES}
        element={
          <PermissionRoute permissions={['can_manage_settings']}>
            <AppLayout>
              <WorkplaceList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.WORKPLACE_DETAIL(':id')}
        element={
          <PermissionRoute permissions={['can_manage_settings']}>
            <AppLayout>
              <WorkplaceDetail />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.USERS}
        element={
          <PermissionRoute permissions={['can_manage_users']}>
            <AppLayout>
              <UserList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.AUDIT_LOGS}
        element={
          <PermissionRoute permissions={['can_manage_users']}>
            <AppLayout>
              <AuditLogList />
            </AppLayout>
          </PermissionRoute>
        }
      />
      <Route
        path={ROUTES.PERSONNEL_PROFILES}
        element={
          <ProtectedRoute>
            <AppLayout>
              <PersonnelProfileList />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.PERSONNEL_PROFILE_DETAIL(':userId')}
        element={
          <ProtectedRoute>
            <AppLayout>
              <PersonnelProfileDetail />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.PERSONNEL_ALERTS}
        element={
          <ProtectedRoute>
            <AppLayout>
              <PersonnelAlertWorkbench />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.MOBILE_ESS}
        element={
          <ProtectedRoute>
            <SpecialistMobilePortal />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.USER_GUIDE}
        element={
          <ProtectedRoute>
            <AppLayout>
              <SystemUserGuidePage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />

      </Routes>
    </Suspense>
  );
}

export default App;
