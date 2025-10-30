import { useState } from 'react';
import { Globe } from 'lucide-react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Exchange from './components/Exchange';
import Transactions from './components/Transactions';
import Account from './components/Account';
import { Button } from './components/ui/button';

type Page = 'login' | 'dashboard' | 'exchange' | 'transactions' | 'account';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [userEmail, setUserEmail] = useState('');

  const navItems: Array<{ page: Page; label: string }> = [
    { page: 'dashboard', label: 'Dashboard' },
    { page: 'exchange', label: 'Exchange' },
    { page: 'transactions', label: 'Transactions' },
    { page: 'account', label: 'Account' },
  ];

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserEmail('');
    setCurrentPage('login');
  };

  const userName = userEmail.split('@')[0];

  if (currentPage === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onNavigateToSignup={() => alert('Sign-up functionality would be implemented here')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-8 h-8" />
            <span className="text-xl">GlobeXchange</span>
          </div>

          <nav className="flex items-center gap-2">
            {navItems.map(({ page, label }) => {
              const isActive = currentPage === page;
              const buttonClass = isActive
                ? 'bg-white border-2 border-black text-gray-900 hover:bg-white hover:text-gray-900'
                : 'bg-white border border-gray-300';

              return (
                <Button
                  key={page}
                  variant={isActive ? 'default' : 'outline'}
                  onClick={() => setCurrentPage(page)}
                  className={buttonClass}
                >
                  {label}
                </Button>
              );
            })}
          </nav>

          <Button
            variant="outline"
            onClick={handleLogout}
            className="bg-white border border-gray-300"
          >
            Logout
          </Button>
        </div>
      </header>

      <main>
        {currentPage === 'dashboard' && <Dashboard userName={userName} />}
        {currentPage === 'exchange' && <Exchange />}
        {currentPage === 'transactions' && <Transactions />}
        {currentPage === 'account' && <Account userEmail={userEmail} />}
      </main>
    </div>
  );
}
