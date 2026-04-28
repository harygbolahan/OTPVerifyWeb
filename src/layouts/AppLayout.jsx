import { Outlet } from 'react-router-dom';
import BottomNav from '../components/ui/BottomNav';
import LiveChatWidget from '../components/ui/LiveChatWidget';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Desktop Container - 70% width centered */}
      <div className="md:max-w-[70%] md:mx-auto md:bg-white md:dark:bg-gray-800 md:min-h-screen md:shadow-2xl">
        <Outlet />
        <BottomNav />
        <LiveChatWidget />
      </div>
    </div>
  );
}
