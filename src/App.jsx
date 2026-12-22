import React from 'react';
import Header from './components/Header';
import ToastContainer from './components/ToastContainer';
import RestaurantModal from './components/RestaurantModal';
import CheckoutDrawer from './components/CheckoutDrawer';
import WalkthroughModal from './components/WalkthroughModal';
import OnboardingPage from './pages/OnboardingPage';
import StudentHomePage from './pages/StudentHomePage';
import MyOrdersPage from './pages/MyOrdersPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import OperationsDashboard from './pages/OperationsDashboard';
import { useMealPool } from './context/MealPoolContext';

export default function App() {
  const { profile, mode, studentView } = useMealPool();

  if (!profile.onboarded && mode === 'student') {
    return (
      <>
        <OnboardingPage />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className="app-shell">
      <Header />

      <main className="main-content">
        {mode === 'ops' ? (
          <OperationsDashboard />
        ) : studentView === 'orders' ? (
          <MyOrdersPage />
        ) : studentView === 'tracking' ? (
          <OrderTrackingPage />
        ) : (
          <StudentHomePage />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            <strong>Swiggy MealPool</strong> — Competition prototype for Swiggy Food for Thought 2.0
          </span>
          <span>
            All campuses, restaurants, prices, reviews &amp; batch metrics are simulated demo data. Not connected to live Swiggy APIs.
          </span>
        </div>
      </footer>

      <RestaurantModal />
      <CheckoutDrawer />
      <WalkthroughModal />
      <ToastContainer />
    </div>
  );
}

