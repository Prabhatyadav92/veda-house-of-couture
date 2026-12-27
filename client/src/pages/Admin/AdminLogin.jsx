import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back to VEDARA Atelier');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E5DDD3] p-8 sm:p-10">
        <div className="text-center mb-8">
          <Link to="/" className="font-serif text-3xl tracking-[0.34em] uppercase text-[#2C221E]">
            VEDA
          </Link>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89758] mt-2">
            House of Couture • Admin
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@vedara.in"
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3 text-xs focus:outline-none focus:border-[#2C221E]"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3 text-xs focus:outline-none focus:border-[#2C221E]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#E5DDD3] text-center">
          <p className="text-[11px] text-[#6E625B]">
            Seeded Admin: <span className="text-[#2C221E]">admin@vedara.in</span> /{' '}
            <span className="text-[#2C221E]">Vedara@2026</span>
          </p>
          <Link
            to="/"
            className="inline-block mt-3 text-[11px] uppercase tracking-[0.16em] text-[#6E625B] hover:text-[#2C221E] underline underline-offset-4"
          >
            Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
