import { useState } from 'react';

export default function AuthPage({ onAuth }: { onAuth: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Replace with real authentication logic
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    onAuth();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f]">
      <div className="bg-[#181818] border border-[#222] rounded-2xl shadow-xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-[#e5e5e5] mb-6 text-center">
          {isLogin ? 'Log In' : 'Sign Up'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Email"
            className="bg-[#222] border border-[#333] rounded-lg px-4 py-3 text-[#e5e5e5] focus:outline-none focus:border-[#00a8ff] transition"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
          />
          <input
            type="password"
            placeholder="Password"
            className="bg-[#222] border border-[#333] rounded-lg px-4 py-3 text-[#e5e5e5] focus:outline-none focus:border-[#00a8ff] transition"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete={isLogin ? 'current-password' : 'new-password'}
          />
          {error && <div className="text-[#ff4444] text-sm text-center">{error}</div>}
          <button
            type="submit"
            className="bg-[#00a8ff] hover:bg-[#0077cc] text-white font-bold py-3 rounded-lg transition"
          >
            {isLogin ? 'Log In' : 'Sign Up'}
          </button>
        </form>
        <div className="mt-6 text-center">
          <button
            className="text-[#00a8ff] hover:underline text-sm"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
          >
            {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
          </button>
        </div>
      </div>
    </div>
  );
}
