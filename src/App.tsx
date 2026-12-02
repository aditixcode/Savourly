import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Link } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { SwitchRestaurantModal } from './components/SwitchRestaurantModal';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { RestaurantDetails } from './pages/RestaurantDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderConfirmation } from './pages/OrderConfirmation';
import { MyOrders } from './pages/MyOrders';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { CraveMatchPlaceholder } from './pages/CraveMatchPlaceholder';
import { SmartBitePlaceholder } from './pages/SmartBitePlaceholder';
import { BiteTogetherPlaceholder } from './pages/BiteTogetherPlaceholder';
import { StoriesPlaceholder } from './pages/StoriesPlaceholder';
import { ProfilePlaceholder } from './pages/ProfilePlaceholder';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

function NotFoundPage() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-bold tracking-widest text-[#174C3C]">404</p>
      <h1 className="mt-2 type-feature text-[30px] text-[#252923] sm:text-[36px]">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-[#596154]">
        Looks like this craving took a wrong turn. Let&apos;s get you back to fresh kitchens.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-2xl bg-[#174C3C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#103A2D]"
      >
        Back to Home
      </Link>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <ScrollToTop />
            <div className="flex min-h-screen flex-col bg-[#F7F5EB] text-[#252923]">
              <Navbar />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/cravematch" element={<CraveMatchPlaceholder />} />
                  <Route path="/smartbite" element={<SmartBitePlaceholder />} />
                  <Route path="/bitetogether" element={<BiteTogetherPlaceholder />} />
                  <Route path="/stories" element={<StoriesPlaceholder />} />
                  <Route path="/stories/:slug" element={<StoriesPlaceholder />} />
                  <Route path="/profile" element={<ProfilePlaceholder />} />
                  <Route path="/restaurant/:id" element={<RestaurantDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/order/:orderId" element={<OrderConfirmation />} />
                  <Route path="/orders" element={<MyOrders />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </div>
              <Footer />
            </div>
            <ToastContainer />
            <SwitchRestaurantModal />
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
