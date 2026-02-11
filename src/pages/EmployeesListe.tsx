import { useEffect, useState } from 'react';
import { getEmployees } from '../services/api';
import { PayrollActions } from './PayRollAction';

type Employee = {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  poste: string;
  periode: string;
  periodeFin: string;
  dateRecrutement: string;
  salaire: number;
  createdAt: string;
};

type Props = {
  token: string;
};

export const EmployeeList = ({ token }: Props) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [months, setMonths] = useState<number[]>([]);
  const monthLabels = [
    'Janvier',
    'Février',
    'Mars',
    'Avril',
    'Mai',
    'Juin',
    'Juillet',
    'Août',
    'Septembre',
    'Octobre',
    'Novembre',
    'Décembre',
  ];
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [loadingMail, setLoadingMail] = useState(false);

  const resetUI = () => {
    setMonths([]);
    setSelectedEmployees([]);
    setMonths([]);
    setLoadingMail(false);
    setLoadingPdf(false);
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const data = await getEmployees(token);
        setEmployees(data);
        console.log(data);
      } catch (err: any) {
        setError(err.message || 'Impossible de récupérer les employés.');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [token]);

  const toggleEmployee = (id: string) => {
    setSelectedEmployees((prev) =>
      prev.includes(id) ? prev.filter((empId) => empId !== id) : [...prev, id]
    );
  };

  const handleSendMailsSelected = async () => {
    if (selectedEmployees.length === 0) {
      alert('Sélectionne au moins un employé');
      return;
    }

    if (months.length === 0) {
      alert('Sélectionne au moins un mois');
      return;
    }

    setLoadingMail(true);
    try {
      const res = await fetch(
        'http://localhost:3000/api/template/employees/payroll/email/bulk',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            employeeIds: selectedEmployees,
            year,
            months,
          }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Erreur envoi mails');
      }

      const data = await res.json();
      alert(data.message);
      resetUI();
    } catch (error: any) {
      alert(error.message || 'Erreur lors de l’envoi des mails');
    }
    setLoadingMail(false);
  };

  const handleDownloadSelected = async () => {
    if (selectedEmployees.length === 0) {
      alert('Sélectionne au moins un employé');
      return;
    }

    if (months.length === 0) {
      alert('Sélectionne au moins un mois');
      return;
    }

    setLoadingPdf(true);
    try {
      const res = await fetch(
        'http://localhost:3000/api/template/employees/payroll/pdf/bulk',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            employeeIds: selectedEmployees,
            year,
            months,
          }),
        }
      );

      if (!res.ok) {
        throw new Error('Erreur lors du téléchargement');
      }

      const blob = await res.blob();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'fiches-paie.zip';

      document.body.appendChild(a);
      a.click();

      a.remove();
      window.URL.revokeObjectURL(url);
      resetUI();
    } catch (error: any) {
      alert(error.message || 'Erreur téléchargement PDF groupé');
    }
    setLoadingPdf(false);
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-10">
      <h2 className="text-xl font-semibold mb-4">Liste des employés</h2>
      <div className="flex gap-4 mb-4 items-center">
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="border p-2 rounded"
        >
          {[2023, 2024, 2025, 2026].map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-2">
          {monthLabels.map((label, index) => {
            const month = index + 1;
            const selected = months.includes(month);

            return (
              <button
                key={month}
                onClick={() =>
                  setMonths((prev) =>
                    selected
                      ? prev.filter((m) => m !== month)
                      : [...prev, month]
                  )
                }
                className={`px-3 py-1 rounded border ${
                  selected ? 'bg-blue-600 text-white' : 'bg-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end gap-3 m-2">
        <button
          onClick={handleDownloadSelected}
          disabled={loadingPdf}
          className={`
    bg-blue-600
    text-white
    px-4
    py-2
    rounded
    flex
    items-center
    justify-center
    gap-2
    transition
    ${loadingPdf ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-700'}
  `}
        >
          {loadingPdf ? (
            <>
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
              Téléchargement...
            </>
          ) : (
            'Télécharger les PDFs'
          )}
        </button>

        <button
          onClick={handleSendMailsSelected}
          disabled={loadingMail}
          className={`
    bg-green-600
    text-white
    px-4
    py-2
    rounded
    flex
    items-center
    justify-center
    gap-2
    transition
    ${loadingMail ? 'opacity-60 cursor-not-allowed' : 'hover:bg-green-700'}
  `}
        >
          {loadingMail ? (
            <>
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
              en cours d’envoi...
            </>
          ) : (
            'envoyer les ’emails'
          )}
        </button>
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Prénom</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Poste</th>
            <th className="border p-2">date de recrutement</th>
            <th className="border p-2">Salaire</th>
            <th className="border p-2">Actions</th>
            <th className="border p-2">Sélection</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td className="border p-2">{emp.nom}</td>
              <td className="border p-2">{emp.prenom}</td>
              <td className="border p-2">{emp.email}</td>
              <td className="border p-2">{emp.poste}</td>
              <td className="border p-2">{emp.dateRecrutement}</td>
              <td className="border p-2">{emp.salaire}</td>
              <td className="border p-2">
                <PayrollActions
                  token={token}
                  employeeId={emp.id}
                  year={year}
                  month={months[0] ?? new Date().getMonth() + 1}
                />
              </td>
              <td className="border p-2 text-center">
                <input
                  type="checkbox"
                  checked={selectedEmployees.includes(emp.id)}
                  onChange={() => toggleEmployee(emp.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
