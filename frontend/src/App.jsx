import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AiDrawer } from './components/AiDrawer';
import { startHeartbeatService } from './services/heartbeatService';

// Customer Pages
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetails } from './pages/ProductDetails';
import { Categories } from './pages/Categories';
import { Search } from './pages/Search';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Cart } from './pages/Cart';
import { Wishlist } from './pages/Wishlist';
import { Checkout } from './pages/Checkout';
import { Orders } from './pages/Orders';
import { OrderDetails } from './pages/OrderDetails';
import { Profile } from './pages/Profile';

// Admin Pages
import { Dashboard as AdminDashboard } from './pages/admin/Dashboard';
import { AdminProducts } from './pages/admin/Products';
import { AdminOrders } from './pages/admin/Orders';
import { Inventory } from './pages/admin/Inventory';
import { Payments } from './pages/admin/Payments';
import { Shipments } from './pages/admin/Shipments';
import { Workflows } from './pages/admin/Workflows';
import { FailureInjection } from './pages/admin/FailureInjection';
import { Reliability } from './pages/admin/Reliability';
import { AuditLogs } from './pages/admin/AuditLogs';
import { Analytics } from './pages/admin/Analytics';
import { AdminUsers } from './pages/admin/Users';
import { Activity } from './pages/admin/Activity';

export const App = () => {
  useEffect(() => {
    // Start Phase 4 online presence heartbeat
    startHeartbeatService(20000);
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
            <Navbar />

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
              <Routes>
                {/* Customer Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/search" element={<Search />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/cart" element={<ProtectedRoute requireCustomer><Cart /></ProtectedRoute>} />
                <Route path="/wishlist" element={<ProtectedRoute requireCustomer><Wishlist /></ProtectedRoute>} />
                <Route path="/checkout" element={<ProtectedRoute requireCustomer><Checkout /></ProtectedRoute>} />
                <Route path="/orders" element={<ProtectedRoute requireCustomer><Orders /></ProtectedRoute>} />
                <Route path="/orders/:id" element={<ProtectedRoute requireCustomer><OrderDetails /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute requireCustomer><Profile /></ProtectedRoute>} />

                {/* Admin Routes */}
                <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminDashboard /></ProtectedRoute>} />
                <Route path="/admin/products" element={<ProtectedRoute requireAdmin><AdminProducts /></ProtectedRoute>} />
                <Route path="/admin/orders" element={<ProtectedRoute requireAdmin><AdminOrders /></ProtectedRoute>} />
                <Route path="/admin/inventory" element={<ProtectedRoute requireAdmin><Inventory /></ProtectedRoute>} />
                <Route path="/admin/payments" element={<ProtectedRoute requireAdmin><Payments /></ProtectedRoute>} />
                <Route path="/admin/shipments" element={<ProtectedRoute requireAdmin><Shipments /></ProtectedRoute>} />
                <Route path="/admin/workflows" element={<ProtectedRoute requireAdmin><Workflows /></ProtectedRoute>} />
                <Route path="/admin/failure-injection" element={<ProtectedRoute requireAdmin><FailureInjection /></ProtectedRoute>} />
                <Route path="/admin/reliability" element={<ProtectedRoute requireAdmin><Reliability /></ProtectedRoute>} />
                <Route path="/admin/audit-logs" element={<ProtectedRoute requireAdmin><AuditLogs /></ProtectedRoute>} />
                <Route path="/admin/analytics" element={<ProtectedRoute requireAdmin><Analytics /></ProtectedRoute>} />
                <Route path="/admin/users" element={<ProtectedRoute requireAdmin><AdminUsers /></ProtectedRoute>} />
                <Route path="/admin/activity" element={<ProtectedRoute requireAdmin><Activity /></ProtectedRoute>} />
              </Routes>
            </main>

            <Footer />
            <AiDrawer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
