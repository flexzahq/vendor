import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { StaffAuthProvider } from "@/contexts/StaffAuthContext";
import { ProfileMenuProvider } from "@/contexts/ProfileMenuContext";
import { ProtectedVendorRoute } from "@/components/ProtectedVendorRoute";
import { VendorLayout } from "@/components/layout/VendorLayout";
import { SettingsLayout } from "@/components/layout/SettingsLayout";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Verification from "@/pages/auth/Verification";
import Clinic from "@/pages/Clinic";
import Token from "@/pages/Token";
import Notifications from "@/pages/Notifications";
import Patients from "@/pages/Patients";
import PatientDetail from "@/pages/PatientDetail";
import BusinessProfile from "@/pages/BusinessProfile";
import Help from "@/pages/Help";
import QueueSettings from "@/pages/QueueSettings";
import OnboardingProfile from "@/pages/OnboardingProfile";
import CompleteProfile from "@/pages/CompleteProfile";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StaffAuthProvider>
        <ProfileMenuProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/onboarding" element={<OnboardingProfile />} />
              <Route path="/verification" element={<Verification />} />

              <Route path="/complete-profile" element={<CompleteProfile />} />

              <Route element={<ProtectedVendorRoute />}>
                <Route element={<VendorLayout />}>
                  <Route path="/clinic" element={<Clinic />} />
                  <Route path="/token" element={<Token />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/patients" element={<Patients />} />
                  <Route path="/settings" element={<SettingsLayout />}>
                    <Route index element={<Navigate to="queue" replace />} />
                    <Route path="queue" element={<QueueSettings />} />
                    <Route path="clinic" element={<BusinessProfile />} />
                    <Route path="help" element={<Help />} />
                  </Route>
                </Route>

                <Route path="/patients/:id" element={<PatientDetail />} />
                <Route path="/business-profile" element={<Navigate to="/settings/clinic" replace />} />
                <Route path="/profile/edit" element={<Navigate to="/settings/clinic" replace />} />
                <Route path="/help" element={<Navigate to="/settings/help" replace />} />
                <Route path="/queue-settings" element={<Navigate to="/settings/queue" replace />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
            <Toaster position="top-center" richColors />
          </BrowserRouter>
        </ProfileMenuProvider>
      </StaffAuthProvider>
    </QueryClientProvider>
  );
}

export default App;
