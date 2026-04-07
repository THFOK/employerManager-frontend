import { useEffect, useState } from 'react';

import { getMe } from '../services/api';

type User = {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: string;
};

export const Header = () => {
  const token = localStorage.getItem('token');

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) return;

      try {
        const data = await getMe(token);
        setUser(data);
      } catch (error) {
        console.error('Erreur récupération user', error);
      }
    };

    fetchUser();
  }, [token]);

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <header className="h-16 bg-white  px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {user && (
          <span className="font-medium text-black">
            WELCOME {user.nom} {user.prenom}
          </span>
        )}
      </div>
      <div>
        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Disconnect
        </button>
      </div>
    </header>
  );
};
