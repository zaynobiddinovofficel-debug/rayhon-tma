import Header from './Header';
import TabBar from './TabBar';

export default function MobileLayout({ children, showHeader = true }) {
  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col"
      style={{ background: '#F8F9FA' }}>
      {showHeader && <Header />}
      <main className="flex-1 overflow-y-auto pb-24">
        {children}
      </main>
      <TabBar />
    </div>
  );
}
