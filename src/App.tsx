import { Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './utils/auth';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import PlanSelection from './pages/PlanSelection';
import TemplateSelection from './pages/TemplateSelection';
import ContentForm from './pages/ContentForm';
import Preview from './pages/Preview';
import Published from './pages/Published';
import Analytics from './pages/Analytics';
import PublicSKU from './pages/PublicSKU';
import Layout from './components/Layout';
import DeveloperMenu from './components/DeveloperMenu';
import TestData from './pages/TestData';
import TestSupabase from './pages/TestSupabase';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const user = auth.getCurrentUser();
  return user ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/test-data" element={<TestData />} />
        <Route path="/test-supabase" element={<TestSupabase />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="plans" element={<PlanSelection />} />
          <Route path="templates" element={<TemplateSelection />} />
          <Route path="content" element={<ContentForm />} />
          <Route path="preview" element={<Preview />} />
          <Route path="published" element={<Published />} />
          <Route path="analytics/:id" element={<Analytics />} />
        </Route>
        <Route path="/sku/:slug" element={<PublicSKU />} />
      </Routes>
      <DeveloperMenu />
    </>
  );
}

export default App;

