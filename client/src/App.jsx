import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { UserAuthProvider } from './context/UserAuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

import Account from './pages/Account';
import ProfilePage from './pages/account/ProfilePage';
import OrdersPage from './pages/account/OrdersPage';
import WishlistPage from './pages/account/WishlistPage';
import RefundsPage from './pages/account/RefundsPage';
import SettingsPage from './pages/account/SettingsPage';
import CustomerService from './pages/CustomerService';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminAddProduct from './pages/admin/AdminAddProduct';
import AdminEditProduct from './pages/admin/AdminEditProduct';
import AdminOrders from './pages/admin/AdminOrders';
import Register from './pages/auth/Register';
import VerifyOTP from './pages/auth/VerifyOTP';
import Login from './pages/auth/Login';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
      <UserAuthProvider>
      <AuthProvider>
        <CartProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1E293B',
                color: '#F8FAFC',
                border: '1px solid rgba(0,128,128,0.2)',
              },
            }}
          />
          <Routes>
            {/* Storefront */}
            <Route path="/" element={<Home />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />

            <Route path="/account" element={<Account />} />
            <Route path="/account/profile"  element={<ProfilePage />} />
            <Route path="/account/orders"   element={<OrdersPage />} />
            <Route path="/account/wishlist" element={<WishlistPage />} />
            <Route path="/account/refunds"  element={<RefundsPage />} />
            <Route path="/account/settings" element={<SettingsPage />} />
            <Route path="/customer-service" element={<CustomerService />} />

            {/* Auth */}
            <Route path="/register"   element={<Register />} />
            <Route path="/verify-otp" element={<VerifyOTP />} />
            <Route path="/login"      element={<Login />} />

            {/* Admin */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/products" element={<ProtectedRoute><AdminProducts /></ProtectedRoute>} />
            <Route path="/admin/products/new" element={<ProtectedRoute><AdminAddProduct /></ProtectedRoute>} />
            <Route path="/admin/products/:id/edit" element={<ProtectedRoute><AdminEditProduct /></ProtectedRoute>} />
            <Route path="/admin/orders" element={<ProtectedRoute><AdminOrders /></ProtectedRoute>} />
          </Routes>
        </CartProvider>
      </AuthProvider>
      </UserAuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
