import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../services/api';
import { CreateEmployee } from './CreateEmployee';

type User = {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: string;
};

type Props = {
  token: string;
};

export const Dashboard = ({ token }: Props) => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getMe(token);
        setUser(data);
      } catch (err: any) {
        setError(err.message);
      }
    };

    fetchUser();
  }, [token]);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    window.location.reload();
  };

  if (error) return <p className="text-red-500">{error}</p>;
  if (!user) return <p>Chargement...</p>;

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">
        Bienvenue {user.nom} {user.prenom}
      </h1>

      <p className="mt-2 text-gray-600">Rôle : {user.role}</p>
      <CreateEmployee token={token} />

      <button
        onClick={logout}
        className="mt-6 bg-red-600 text-white px-4 py-2 rounded"
      >
        Déconnexion
      </button>
    </div>
  );
};
