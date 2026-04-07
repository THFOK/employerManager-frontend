import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';

type LoginResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
};

type Props = {
  onLogin: (token: string) => void;
};

export const Login = ({ onLogin }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    try {
      setLoading(true);

      const data: LoginResponse = await login(email, password);

      localStorage.setItem('token', data.token);

      onLogin(data.token);

      navigate('/dashboard');
    } catch (err: any) {
      setError(
        err.message || 'Impossible de se connecter. Vérifiez vos identifiants.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 w-72 mx-auto mt-20"
    >
      <h1 className="text-xl font-bold text-center">Connexion</h1>

      <input
        type="email"
        placeholder="Email"
        className="border p-2 rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="password"
        className="border p-2 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className={`p-2 rounded text-white ${
          loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600'
        }`}
      >
        {loading ? 'Connexion...' : 'Log in'}
      </button>

      <p className="text-sm text-center text-gray-500">
        No account yet ?{' '}
        <Link
          to="/employers/create"
          className="text-blue-600 font-medium hover:underline"
        >
          Create an employer account
        </Link>
      </p>
    </form>
  );
};
