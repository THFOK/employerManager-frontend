import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEmployee } from '../services/api';

type Props = {
  token: string;
};

export const CreateEmployee = ({ token }: Props) => {
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    poste: '',
    salaire: '',
    periode: '',
    periodeFin: '',
    dateRecrutement: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      await createEmployee(
        {
          ...form,
          salaire: Number(form.salaire),
        },
        token
      );

      setSuccess('Employé créé avec succès');
      setForm({
        nom: '',
        prenom: '',
        email: '',
        poste: '',
        salaire: '',
        periode: '',
        periodeFin: '',
        dateRecrutement: '',
      });
      setTimeout(() => {
        navigate('/employees');
      }, 800);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Créer un employé
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Nom */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Nom</label>
          <input
            name="nom"
            value={form.nom}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Prénom */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Prénom</label>
          <input
            name="prenom"
            value={form.prenom}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Poste */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Poste</label>
          <input
            name="poste"
            value={form.poste}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <input
          name="periode"
          placeholder="Période de Debut"
          className="border p-2 rounded"
          value={form.periode}
          onChange={handleChange}
        />
        <input
          name="periodeFin"
          placeholder="Période de Fin"
          className="border p-2 rounded"
          value={form.periodeFin}
          onChange={handleChange}
        />

        <input
          type="date"
          name="dateRecrutement"
          className="border p-2 rounded"
          value={form.dateRecrutement}
          onChange={handleChange}
        />

        {/* Salaire */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Salaire</label>
          <input
            name="salaire"
            type="number"
            value={form.salaire}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 transition text-white font-medium py-2 rounded-md"
        >
          Créer l’employé
        </button>

        {error && <p className="text-red-600 text-sm text-center">{error}</p>}

        {success && (
          <p className="text-green-600 text-sm text-center">{success}</p>
        )}
      </form>
    </div>
  );
};
