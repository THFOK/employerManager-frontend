import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEmployer } from '../services/api';

type EmployerFormData = {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role: string;
};

type Props = {
  setToken: (token: string | null) => void;
};

export const CreateEmployer = ({ setToken }: Props) => {
  const [form, setForm] = useState<EmployerFormData>({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    role: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = (): string | null => {
    if (
      !form.nom ||
      !form.prenom ||
      !form.email ||
      !form.password ||
      !form.role
    ) {
      return 'Tous les champs sont obligatoires';
    }

    if (!form.email.includes('@')) {
      return 'Adresse email invalide';
    }

    if (form.password.length < 6) {
      return 'Le mot de passe doit contenir au moins 6 caractères';
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await createEmployer(form);
      localStorage.removeItem('token');
      setToken(null);
      setSuccess('Employer créé avec succès');

      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 w-80 mx-auto mt-20"
    >
      <h2 className="text-xl font-semibold text-center">
        Creating an employer
      </h2>

      <input
        name="nom"
        placeholder="Nom ou entreprise"
        className="border p-2 rounded"
        value={form.nom}
        onChange={handleChange}
      />
      <input
        name="prenom"
        placeholder="Prénom"
        className="border p-2 rounded"
        value={form.prenom}
        onChange={handleChange}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        className="border p-2 rounded"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Mot de passe"
        className="border p-2 rounded"
        value={form.password}
        onChange={handleChange}
      />

      <select
        name="role"
        className="border p-2 rounded"
        value={form.role}
        onChange={handleChange}
      >
        <option value="">Select a role</option>
        <option value="EMPLOYER">Employer</option>
      </select>

      <button className="bg-green-600 text-white p-2 rounded">Create</button>

      {error && <p className="text-red-500 text-sm">{error}</p>}
      {success && <p className="text-green-600 text-sm">{success}</p>}
    </form>
  );
};
