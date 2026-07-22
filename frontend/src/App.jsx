import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import TrainerDashboardPage from './pages/TrainerDashboardPage';
import TrainerEditPage from './pages/TrainerEditPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import SearchTrainersPage from './pages/SearchTrainersPage';
import TrainerDetailsPage from './pages/TrainerDetailsPage';
import ProtectedRoute from './routes/ProtectedRoute';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/search" element={<SearchTrainersPage />} />
          <Route path="/trainers/:id" element={<TrainerDetailsPage />} />
          <Route
            path="/trainer/dashboard"
            element={
              <ProtectedRoute roles={['trainer']}>
                <TrainerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainer/edit"
            element={
              <ProtectedRoute roles={['trainer']}>
                <TrainerEditPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute roles={['gym_owner']}>
                <OwnerDashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
