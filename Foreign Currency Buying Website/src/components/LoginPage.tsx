import { useState } from 'react';
import { Globe } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';

interface LoginPageProps {
  onLogin: (email: string) => void;
  onNavigateToSignup: () => void;
}

export default function LoginPage({ onLogin, onNavigateToSignup }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberPassword, setRememberPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Globe className="w-8 h-8" />
          <span className="text-xl">GlobeXchange</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md px-4">
          <h1 className="text-center mb-12">Login Page</h1>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <Input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border-gray-300"
                required
              />
            </div>

            <div>
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border-gray-300"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberPassword}
                  onCheckedChange={(checked) => setRememberPassword(checked as boolean)}
                />
                <label htmlFor="remember" className="text-sm">
                  Remember Password
                </label>
              </div>
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot Password
              </a>
            </div>

            <div className="flex gap-4">
              <Button
                type="submit"
                className="flex-1 bg-blue-400 hover:bg-blue-500 text-black rounded-full"
              >
                Login
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onNavigateToSignup}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-black border-gray-400 rounded-full"
              >
                Sign-up
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
