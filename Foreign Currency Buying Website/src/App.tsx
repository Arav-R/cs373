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
            <Button
              variant={currentPage === 'dashboard' ? 'default' : 'outline'}
              onClick={() => setCurrentPage('dashboard')}
              className={currentPage === 'dashboard' ? 'bg-white border-2 border-black' : 'bg-white border border-gray-300'}
            >
              Dashboard
            </Button>
            <Button
              variant={currentPage === 'exchange' ? 'default' : 'outline'}
              onClick={() => setCurrentPage('exchange')}
              className={currentPage === 'exchange' ? 'bg-white border-2 border-black' : 'bg-white border border-gray-300'}
            >
              Exchange
            </Button>
            <Button
              variant={currentPage === 'transactions' ? 'default' : 'outline'}
              onClick={() => setCurrentPage('transactions')}
              className={currentPage === 'transactions' ? 'bg-white border-2 border-black' : 'bg-white border border-gray-300'}
            >
              Transactions
            </Button>
            <Button
              variant={currentPage === 'account' ? 'default' : 'outline'}
              onClick={() => setCurrentPage('account')}
              className={currentPage === 'account' ? 'bg-white border-2 border-black' : 'bg-white border border-gray-300'}
            >
              Account
            </Button>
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
