import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import { AnimatePresence } from 'motion/react';
import { CartProvider } from './context/CartContext';
import { FlyingCartOverlay } from './components/FlyingCartOverlay';
import { PageTransition } from './components/PageTransition';
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { GenomeSetupScreen } from './screens/GenomeSetupScreen';
import { GenomeResultScreen } from './screens/GenomeResultScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { AIAssistantScreen } from './screens/AIAssistantScreen';
import { SearchScreen } from './screens/SearchScreen';
import { ProductScreen } from './screens/ProductScreen';
import { CartScreen } from './screens/CartScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { VisualSearchScreen } from './screens/VisualSearchScreen';
import { BudgetBuilderScreen } from './screens/BudgetBuilderScreen';
import { ShoppingGenomeScreen } from './screens/ShoppingGenomeScreen';
import { LifeEventScreen } from './screens/LifeEventScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { WishlistScreen } from './screens/WishlistScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { PriceAlertsScreen } from './screens/PriceAlertsScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { HelpScreen } from './screens/HelpScreen';
import { PaymentMethodsScreen } from './screens/PaymentMethodsScreen';
import { AddressesScreen } from './screens/AddressesScreen';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><SplashScreen /></PageTransition>} />
        <Route path="/onboarding" element={<PageTransition><OnboardingScreen /></PageTransition>} />
        <Route path="/genome-setup" element={<PageTransition><GenomeSetupScreen /></PageTransition>} />
        <Route path="/genome-result" element={<PageTransition><GenomeResultScreen /></PageTransition>} />
        <Route path="/home" element={<PageTransition><HomeScreen /></PageTransition>} />
        <Route path="/explore" element={<PageTransition><ExploreScreen /></PageTransition>} />
        <Route path="/try-on" element={<PageTransition><VisualSearchScreen /></PageTransition>} />
        <Route path="/ai-assistant" element={<PageTransition><AIAssistantScreen /></PageTransition>} />
        <Route path="/search" element={<PageTransition><SearchScreen /></PageTransition>} />
        <Route path="/product" element={<PageTransition><ProductScreen /></PageTransition>} />
        <Route path="/cart" element={<PageTransition><CartScreen /></PageTransition>} />
        <Route path="/profile" element={<PageTransition><ProfileScreen /></PageTransition>} />
        <Route path="/visual-search" element={<PageTransition><VisualSearchScreen /></PageTransition>} />
        <Route path="/budget-builder" element={<PageTransition><BudgetBuilderScreen /></PageTransition>} />
        <Route path="/genome" element={<PageTransition><ShoppingGenomeScreen /></PageTransition>} />
        <Route path="/life-event" element={<PageTransition><LifeEventScreen /></PageTransition>} />
        <Route path="/checkout" element={<PageTransition><CheckoutScreen /></PageTransition>} />
        <Route path="/wishlist" element={<PageTransition><WishlistScreen /></PageTransition>} />
        <Route path="/orders" element={<PageTransition><OrdersScreen /></PageTransition>} />
        <Route path="/price-alerts" element={<PageTransition><PriceAlertsScreen /></PageTransition>} />
        <Route path="/notifications" element={<PageTransition><NotificationsScreen /></PageTransition>} />
        <Route path="/help" element={<PageTransition><HelpScreen /></PageTransition>} />
        <Route path="/payment-methods" element={<PageTransition><PaymentMethodsScreen /></PageTransition>} />
        <Route path="/addresses" element={<PageTransition><AddressesScreen /></PageTransition>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="size-full bg-background">
          <AnimatedRoutes />
          <FlyingCartOverlay />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
