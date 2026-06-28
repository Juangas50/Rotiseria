import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './components/Toast';
import { HomeScreen } from './screens/HomeScreen';
import { MenuScreen } from './screens/MenuScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { SuccessScreen } from './screens/SuccessScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import { AdminScreen } from './screens/AdminScreen';
import { AboutScreen } from './screens/AboutScreen';
import { ContactScreen } from './screens/ContactScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';
import { AccountScreen } from './screens/AccountScreen';

function AppContent() {
  const [screen, setScreen] = useState('home');
  const [order, setOrder] = useState(null);
  const [menuCategory, setMenuCategory] = useState(null);

  function navigate(target, data) {
    if (target === 'menu') {
      setMenuCategory(data || null);
    }
    setScreen(target);
    window.scrollTo(0, 0);
  }

  function handleOrderComplete(orderData) {
    setOrder(orderData);
    setScreen('success');
    window.scrollTo(0, 0);
  }

  if (screen === 'admin') {
    return <AdminScreen onExit={() => navigate('home')} />;
  }

  switch (screen) {
    case 'home':
      return <HomeScreen onNavigate={navigate} />;
    case 'menu':
      return <MenuScreen onNavigate={navigate} initialCategory={menuCategory} />;
    case 'cart':
      return <CartScreen onNavigate={navigate} />;
    case 'checkout':
      return (
        <CheckoutScreen
          onNavigate={navigate}
          onOrderComplete={handleOrderComplete}
        />
      );
    case 'success':
      return <SuccessScreen order={order} onNavigate={navigate} />;
    case 'tracking':
      return <TrackingScreen order={order} onNavigate={navigate} />;
    case 'about':
      return <AboutScreen onNavigate={navigate} />;
    case 'contact':
      return <ContactScreen onNavigate={navigate} />;
    case 'account':
      return <AccountScreen onNavigate={navigate} />;
    case '404':
      return <NotFoundScreen onNavigate={navigate} />;
    default:
      return <NotFoundScreen onNavigate={navigate} />;
  }
}

export default function App() {
  return (
    <CartProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </CartProvider>
  );
}
