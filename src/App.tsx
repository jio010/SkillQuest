import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { screens } from './data/screens';
import { CategoriesPage, CompanyPage, DashboardPage, LoginPage, RegisterPage, WelcomePage } from './pages/CorePages';
import { JourneyScreen } from './pages/JourneyScreen';

function AppRoutes() {
  const location = useLocation();
  const isAuthPage = ['/welcome', '/register', '/login', '/journey/01-splash', '/journey/02-register'].includes(location.pathname);
  const content = <Routes>
    <Route path="/" element={<Navigate to="/welcome" replace />} />
    <Route path="/welcome" element={<WelcomePage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/journey/01-splash" element={<Navigate to="/welcome" replace />} />
    <Route path="/journey/02-register" element={<Navigate to="/register" replace />} />
    <Route path="/dashboard" element={<DashboardPage />} />
    <Route path="/dashboard/after-submission" element={<JourneyScreen id={14} />} />
    <Route path="/categories" element={<CategoriesPage />} />
    <Route path="/companies/technova" element={<CompanyPage />} />
    {screens.filter((screen) => ![1, 2, 3, 4, 5, 14].includes(screen.id)).map((screen) => <Route key={screen.id} path={screen.path} element={<JourneyScreen id={screen.id} />} />)}
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>;
  return isAuthPage ? content : <AppLayout>{content}</AppLayout>;
}

export default function App() {
  return <AppRoutes />;
}
