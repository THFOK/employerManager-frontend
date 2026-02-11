import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Login } from './pages/Login';
import { CreateEmployer } from './pages/CreateEmployer';
import { Dashboard } from './pages/Dashboard';
import { ProtectedRoute } from './assets/routes/ProtectedRoute';
import { EmployeeList } from './pages/EmployeesListe';

function App() {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token');
    console.log('TOKEN APP:', token);
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/employers/create"
          element={<CreateEmployer setToken={setToken} />}
        />

        <Route
          path="/login"
          element={
            token ? <Navigate to="/dashboard" /> : <Login onLogin={setToken} />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute token={token}>
              <Dashboard token={token!} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employees"
          element={
            <ProtectedRoute token={token}>
              <EmployeeList token={token!} />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/employers/create" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
