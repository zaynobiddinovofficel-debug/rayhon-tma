import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './i18n';
import MobileLayout from './components/layout/MobileLayout';
import Splash from './pages/Splash';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Feedback from './pages/Feedback';
import Success from './pages/Success';
import { useAppStore } from './store/useAppStore';

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

const transition = { duration: 0.22, ease: 'easeInOut' };

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      style={{ minHeight: '100%' }}>
      {children}
    </motion.div>
  );
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const { activeTab, orderResult } = useAppStore();

  if (!splashDone) {
    return <Splash onDone={() => setSplashDone(true)} />;
  }

  // Success page — no tab bar
  if (activeTab === 'success' && orderResult) {
    return <Success />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'menu': return <PageWrapper key="menu"><Home /></PageWrapper>;
      case 'cart': return <PageWrapper key="cart"><Cart /></PageWrapper>;
      case 'feedback': return <PageWrapper key="feedback"><Feedback /></PageWrapper>;
      default: return <PageWrapper key="menu"><Home /></PageWrapper>;
    }
  };

  return (
    <MobileLayout>
      <AnimatePresence mode="wait">
        {renderPage()}
      </AnimatePresence>
    </MobileLayout>
  );
}
