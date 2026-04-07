import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useCallback } from 'react';

import { Login } from './pages/Login';
import { CreateEmployer } from './pages/CreateEmployer';
import { Dashboard } from './pages/Dashboard';
import { EmployeeList } from './pages/EmployeesListe';
import { CreateEmployee } from './pages/CreateEmployee';
import { PayrollActions } from './pages/PayRollAction';
import { MailSettings } from './pages/MailUserSeting';
import { ProtectedRoute } from './assets/routes/ProtectedRoute';
import { LayoutDashboard } from './layout/LayoutDashboard';
import TemplateSettings from './pages/TemplateSettings';
import { Settings } from './pages/settings';

function App() {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token');
  });

  const handleToken = useCallback((newToken: string | null) => {
    if (newToken) {
      localStorage.setItem('token', newToken);
    } else {
      localStorage.removeItem('token');
    }
    setToken(newToken);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/employers/create"
          element={<CreateEmployer setToken={handleToken} />}
        />

        <Route
          path="/login"
          element={
            token ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login onLogin={handleToken} />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute token={token}>
              <LayoutDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard token={token!} />} />
          <Route path="employees" element={<EmployeeList token={token!} />} />
          <Route
            path="employees/create"
            element={<CreateEmployee token={token!} />}
          />
          <Route path="payroll/:employeeId" element={<PayrollActions />} />

          <Route path="Settings" element={<Settings token={token!} />}>
            <Route index element={<Navigate to="mail" />} />
            <Route path="mail" element={<MailSettings token={token!} />} />
            <Route
              path="template"
              element={<TemplateSettings token={token!} />}
            />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
