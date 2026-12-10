import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { LandingPage } from '@/pages/LandingPage';
import { HowItWorksPage } from '@/pages/HowItWorksPage';
import { AuthPage } from '@/pages/AuthPage';
import { RoleSelectPage } from '@/pages/RoleSelectPage';
import { BeneficiaryRequestProvider } from '@/pages/beneficiary/BeneficiaryRequestContext';
import { BeneficiaryHome } from '@/pages/beneficiary/BeneficiaryHome';
import { BeneficiaryRequests } from '@/pages/beneficiary/BeneficiaryRequests';
import { BeneficiaryCreateRequest } from '@/pages/beneficiary/BeneficiaryCreateRequest';
import { BeneficiaryRequestDetails } from '@/pages/beneficiary/BeneficiaryRequestDetails';
import { BeneficiaryNotifications } from '@/pages/beneficiary/BeneficiaryNotifications';
import { BeneficiaryProfilePage } from '@/pages/beneficiary/BeneficiaryProfilePage';
import { DonorProvider } from '@/pages/donor/DonorContext';
import { DonorHome } from '@/pages/donor/DonorHome';
import { DonorDiscover } from '@/pages/donor/DonorDiscover';
import { DonorPledges, DonorPledgeDetails } from '@/pages/donor/DonorPledges';
import { DonorNotifications } from '@/pages/donor/DonorNotifications';
import { DonorProfilePage } from '@/pages/donor/DonorProfilePage';
import { RequireRole, RequireAdmin } from '@/auth/RequireRole';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { AdminHome } from '@/pages/admin/AdminHome';
import { AdminRequests } from '@/pages/admin/AdminRequests';
import { AdminRequestReview } from '@/pages/admin/AdminRequestReview';
import { AdminUsers } from '@/pages/admin/AdminUsers';
import { AdminReports } from '@/pages/admin/AdminReports';
import { AdminNotifications } from '@/pages/admin/AdminNotifications';
import { AdminProfilePage } from '@/pages/admin/AdminProfilePage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/role-select" element={<RoleSelectPage />} />
          <Route
            path="/beneficiary/*"
            element={
              <RequireRole role="beneficiary">
                <BeneficiaryRequestProvider>
                  <Routes>
                  <Route index element={<BeneficiaryHome />} />
                  <Route path="requests" element={<BeneficiaryRequests />} />
                  <Route path="requests/:id" element={<BeneficiaryRequestDetails />} />
                  <Route path="create" element={<BeneficiaryCreateRequest />} />
                  <Route path="notifications" element={<BeneficiaryNotifications />} />
                  <Route path="profile" element={<BeneficiaryProfilePage />} />
                  </Routes>
                </BeneficiaryRequestProvider>
              </RequireRole>
            }
          />
          <Route
            path="/donor/*"
            element={
              <RequireRole role="donor">
                <DonorProvider>
                  <Routes>
                  <Route index element={<DonorHome />} />
                  <Route path="discover" element={<DonorDiscover />} />
                  <Route path="pledges" element={<DonorPledges />} />
                  <Route path="pledges/:id" element={<DonorPledgeDetails />} />
                  <Route path="notifications" element={<DonorNotifications />} />
                  <Route path="profile" element={<DonorProfilePage />} />
                  </Routes>
                </DonorProvider>
              </RequireRole>
            }
          />
          <Route
            path="/admin/login"
            element={<AdminLoginPage />}
          />
          <Route
            path="/admin/*"
            element={
              <RequireAdmin>
                <Routes>
                <Route index element={<AdminHome />} />
                <Route path="requests" element={<AdminRequests />} />
                <Route path="requests/:id" element={<AdminRequestReview />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="notifications" element={<AdminNotifications />} />
                <Route path="profile" element={<AdminProfilePage />} />
                </Routes>
              </RequireAdmin>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
