/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Booking from './pages/Booking';
import DashboardLayout from './layouts/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import Requests from './pages/dashboard/Requests';
import Assign from './pages/dashboard/Assign';
import MaintenanceForm from './pages/dashboard/MaintenanceForm';
import Equipment from './pages/dashboard/Equipment';
import Customers from './pages/dashboard/Customers';
import Reports from './pages/dashboard/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/agendar" element={<Booking />} />
        
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="peticiones" element={<Requests />} />
          <Route path="asignar" element={<Assign />} />
          <Route path="mantenimiento" element={<MaintenanceForm />} />
          <Route path="equipos" element={<Equipment />} />
          <Route path="clientes" element={<Customers />} />
          <Route path="informes" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
