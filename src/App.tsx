import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FingerprintProvider } from './contexts/FingerprintContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import Login from './pages/Login/Login';
import StudentDashboard from './pages/StudentDashboard/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import AttendanceHistory from './pages/AttendanceHistory/AttendanceHistory';
import ScheduleView from './pages/ScheduleView/ScheduleView';
import Devices from './pages/Devices/Devices';
import ImportSchedule from './pages/ImportSchedule/ImportSchedule';
import { PrivateRoute } from './components/PrivateRoute';
import AccessPointsManager from './pages/AccessPointsManager/AccessPointsManager';
import ScheduleEditor from './pages/ScheduleEditor/ScheduleEditor';
import ImportUsers from './pages/ImportUsers/ImportUsers';
import AllDevices from './pages/AllDevices/AllDevices';

function App() {
  return (
    <BrowserRouter>
      <FingerprintProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<Layout />}>
              <Route path="/student" element={
                <PrivateRoute allowedRoles={['student']}><StudentDashboard /></PrivateRoute>
              } />
              <Route path="/teacher" element={
                <PrivateRoute allowedRoles={['teacher']}><TeacherDashboard /></PrivateRoute>
              } />
              <Route path="/access-points" element={
                <PrivateRoute allowedRoles={['admin']}><AccessPointsManager /></PrivateRoute>
              } />
              <Route path="/admin" element={
                <PrivateRoute allowedRoles={['admin']}><AdminDashboard /></PrivateRoute>
              } />
              <Route path="/attendance-history" element={
                <PrivateRoute allowedRoles={['student']}><AttendanceHistory /></PrivateRoute>
              } />
              <Route path="/schedule" element={
                <PrivateRoute allowedRoles={['student']}><ScheduleView /></PrivateRoute>
              } />
              <Route path="/devices" element={
                <PrivateRoute><Devices /></PrivateRoute>
              } />
              <Route path="/import-schedule" element={
                <PrivateRoute allowedRoles={['teacher', 'admin']}><ImportSchedule /></PrivateRoute>
              } />
              <Route path="/schedule-editor" element={
                <PrivateRoute allowedRoles={['admin']}><ScheduleEditor /></PrivateRoute>
              } />
              <Route path="/import-users" element={
                <PrivateRoute allowedRoles={['admin']}><ImportUsers /></PrivateRoute>
              } />
              <Route path="/admin/devices" element={
                <PrivateRoute allowedRoles={['admin']}><AllDevices /></PrivateRoute>
              } />
            </Route>
            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
        </AuthProvider>
      </FingerprintProvider>
    </BrowserRouter>
  );
}

export default App;