import { useEffect, useState } from 'react';
import { getEmployees, updateEmployee, deleteEmployee } from '../services/api';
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

// ── Modal suppression ─────────────────────────────────────────────────────────
const DeleteModal = ({
  employee,
  onConfirm,
  onCancel,
  loading,
}: {
  employee: Employee;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) => (
  <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
    <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md mx-4">
      <h3 className="text-lg font-semibold mb-2">Supprimer l&#39;employé</h3>
      <p className="text-gray-600 mb-6">
        Voulez-vous vraiment supprimer{' '}
        <span className="font-semibold text-gray-900">
          {employee.prenom} {employee.nom}
        </span>{' '}
        ? Cette action est irréversible.
      </p>
      <div className="flex justify-end gap-3">
        <button
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-300 transition disabled:opacity-50"
        >
          Annuler
        </button>
        <button
          onClick={onConfirm}
          disabled={loading}
          className={`px-4 py-2 rounded bg-red-600 text-white flex items-center gap-2 transition ${
            loading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-red-700'
          }`}
        >
          {loading ? (
            <>
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Suppression...
            </>
          ) : (
            'Supprimer'
          )}
        </button>
      </div>
    </div>
  </div>
);

// ── Modal édition ─────────────────────────────────────────────────────────────
const EditModal = ({
  employee,
  onSave,
  onCancel,
  loading,
}: {
  employee: Employee;
  onSave: (data: Partial<Employee>) => void;
  onCancel: () => void;
  loading: boolean;
}) => {
  const [form, setForm] = useState({
    nom: employee.nom,
    prenom: employee.prenom,
    email: employee.email,
    poste: employee.poste,
    salaire: employee.salaire,
    dateRecrutement: employee.dateRecrutement?.slice(0, 10) ?? '',
    periode: employee.periode?.slice(0, 10) ?? '',
    periodeFin: employee.periodeFin?.slice(0, 10) ?? '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'salaire' ? Number(value) : value,
    }));
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm  flex items-center justify-center z-50 overflow-y-auto py-8">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold">Modifier l&#39;employé</h3>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom
            </label>
            <input
              name="nom"
              value={form.nom}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prénom
            </label>
            <input
              name="prenom"
              value={form.prenom}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Poste
            </label>
            <input
              name="poste"
              value={form.poste}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Salaire
            </label>
            <input
              name="salaire"
              type="number"
              value={form.salaire}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date recrutement
            </label>
            <input
              name="dateRecrutement"
              type="date"
              value={form.dateRecrutement}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Début contrat
            </label>
            <input
              name="periode"
              type="date"
              value={form.periode}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fin contrat
            </label>
            <input
              name="periodeFin"
              type="date"
              value={form.periodeFin}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-300 transition disabled:opacity-50"
          >
            Annuler
          </button>
          <button
            onClick={() => onSave(form)}
            disabled={loading}
            className={`px-4 py-2 rounded bg-blue-600 text-white flex items-center gap-2 transition ${
              loading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-700'
            }`}
          >
            {loading ? (
              <>
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                Enregistrement...
              </>
            ) : (
              'Enregistrer'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Composant principal ───────────────────────────────────────────────────────
export const EmployeeList = ({ token }: Props) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [months, setMonths] = useState<number[]>([]);
  const monthLabels = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [loadingMail, setLoadingMail] = useState(false);

  // ── États suppression ─────────────────────────────────────────────────────
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(
    null
  );
  const [loadingDelete, setLoadingDelete] = useState(false);

  // ── États édition ─────────────────────────────────────────────────────────
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);
  const [loadingEdit, setLoadingEdit] = useState(false);

  const resetUI = () => {
    setMonths([]);
    setSelectedEmployees([]);
    setLoadingMail(false);
    setLoadingPdf(false);
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const data = await getEmployees(token);
        setEmployees(data);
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

  // ── Supprimer ─────────────────────────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    if (!employeeToDelete) return;

    setLoadingDelete(true);
    try {
      await deleteEmployee(token, employeeToDelete.id);

      setEmployees((prev) => prev.filter((e) => e.id !== employeeToDelete.id));
      setSelectedEmployees((prev) =>
        prev.filter((id) => id !== employeeToDelete.id)
      );
      setEmployeeToDelete(null);
    } catch (error: any) {
      alert(error.message || 'Erreur lors de la suppression');
    } finally {
      setLoadingDelete(false);
    }
  };

  // ── Éditer ────────────────────────────────────────────────────────────────
  const handleEditSave = async (data: Partial<Employee>) => {
    if (!employeeToEdit) return;

    setLoadingEdit(true);
    try {
      const updated = await updateEmployee(token, employeeToEdit.id, data);

      setEmployees((prev) =>
        prev.map((e) => (e.id === employeeToEdit.id ? { ...e, ...updated } : e))
      );
      setEmployeeToEdit(null);
    } catch (error: any) {
      alert(error.message || 'Erreur lors de la modification');
    } finally {
      setLoadingEdit(false);
    }
  };

  // ── Envoyer emails ────────────────────────────────────────────────────────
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
      alert(error.message || "Erreur lors de l'envoi des mails");
    }
    setLoadingMail(false);
  };

  // ── Télécharger PDFs ──────────────────────────────────────────────────────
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

      if (!res.ok) throw new Error('Erreur lors du téléchargement');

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

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6 w-full max-w-full overflow-hidden">
      {/* ── Modals ─────────────────────────────────────────────────────────── */}
      {employeeToDelete && (
        <DeleteModal
          employee={employeeToDelete}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setEmployeeToDelete(null)}
          loading={loadingDelete}
        />
      )}
      {employeeToEdit && (
        <EditModal
          employee={employeeToEdit}
          onSave={handleEditSave}
          onCancel={() => setEmployeeToEdit(null)}
          loading={loadingEdit}
        />
      )}

      {/* ── Titre ──────────────────────────────────────────────────────────── */}
      <h2 className="text-xl font-semibold mb-4">List of employees</h2>

      {/* ── Sélecteur année + mois ─────────────────────────────────────────── */}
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

      {/* ── Boutons actions groupées ───────────────────────────────────────── */}
      <div className="flex justify-end gap-3 m-2">
        <button
          onClick={handleDownloadSelected}
          disabled={loadingPdf}
          className={`bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2 transition ${
            loadingPdf ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-700'
          }`}
        >
          {loadingPdf ? (
            <>
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Download...
            </>
          ) : (
            'Download PDFs'
          )}
        </button>

        <button
          onClick={handleSendMailsSelected}
          disabled={loadingMail}
          className={`bg-green-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2 transition ${
            loadingMail ? 'opacity-60 cursor-not-allowed' : 'hover:bg-green-700'
          }`}
        >
          {loadingMail ? (
            <>
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              being sent...
            </>
          ) : (
            'send the emails'
          )}
        </button>
      </div>

      {/* ── Tableau ─────────────────────────────────────────────────────────── */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">First Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Job</th>
            <th className="border p-2">date of recruitment</th>
            <th className="border p-2">Salary</th>
            <th className="border p-2">Actions</th>
            <th className="border p-2">Edit</th>
            <th className="border p-2">Delete</th>
            <th className="border p-2">Selection</th>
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

              {/* Actions paie — inchangé */}
              <td className="border p-2">
                <PayrollActions
                  token={token}
                  employeeId={emp.id}
                  year={year}
                  month={months[0] ?? new Date().getMonth() + 1}
                />
              </td>

              {/* Bouton édition */}
              <td className="border p-2 text-center">
                <button
                  onClick={() => setEmployeeToEdit(emp)}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition text-sm"
                >
                  Edit
                </button>
              </td>

              {/* Bouton suppression */}
              <td className="border p-2 text-center">
                <button
                  onClick={() => setEmployeeToDelete(emp)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition text-sm"
                >
                  Delete
                </button>
              </td>

              {/* Checkbox sélection — inchangé */}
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
