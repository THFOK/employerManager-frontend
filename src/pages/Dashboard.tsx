import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import { getMe, getEmployees } from '../services/api';
import {
  Users,
  Bell,
  Activity,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

type Employee = {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  poste: string;
};

type Props = {
  token: string;
};

export const Dashboard = ({ token }: Props) => {
  const [user, setUser] = useState<Employee | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  // const navigate = useNavigate();
  const [date, setDate] = useState(new Date());
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const me = await getMe(token);
      setUser(me);

      const emps = await getEmployees(token);
      setEmployees(emps);
    };

    fetchData();
  }, [token]);

  const getInitials = (nom: string, prenom: string) =>
    `${nom[0]}${prenom[0]}`.toUpperCase();

  // const logout = () => {
  //   localStorage.removeItem('token');
  //   navigate('/login');
  // };
  const year = date.getFullYear();
  const month = date.getMonth();

  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month;

  const todayNumber = today.getDate();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const changeMonth = (direction: number) => {
    setDate(new Date(year, month + direction, 1));
  };

  const monthLabel = date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  const displayedEmployees = showAll ? employees : employees.slice(0, 8);
  const hasMore = employees.length > 8;

  if (!user) return <p className="p-10">Chargement...</p>;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200 p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome {user.nom} {user.prenom}
          </h1>
          <p className="text-slate-500 mt-1">{user.poste}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <div className="backdrop-blur-xl bg-white/60 p-6 rounded-3xl shadow-lg border border-white/30">
          <h2 className="font-semibold text-lg flex items-center gap-2 mb-6">
            <Users size={20} />
            My team
          </h2>

          {employees.length === 0 ? (
            <p className="text-sm text-slate-500">No employees</p>
          ) : (
            <>
              <div className="flex flex-wrap gap-4">
                {displayedEmployees.map((emp) => (
                  <div
                    key={emp.id}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold shadow">
                      {getInitials(emp.nom, emp.prenom)}
                    </div>

                    <span className="text-xs text-slate-600 text-center">
                      {emp.nom}
                    </span>
                  </div>
                ))}
              </div>

              {hasMore && (
                <button
                  onClick={() => setShowAll((s) => !s)}
                  className="
mt-4
inline-flex
items-center
gap-2
px-4
py-2
rounded-xl
bg-blue-600
text-white
text-sm
font-semibold
shadow
transition-all
duration-200
hover:bg-blue-700
hover:shadow-lg
active:scale-95
"
                >
                  {showAll
                    ? 'Voir moins'
                    : `Voir plus (${employees.length - 8})`}
                </button>
              )}
            </>
          )}
        </div>

        <div className="backdrop-blur-xl bg-white/60 p-6 rounded-3xl shadow-lg border border-white/30">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              <Bell size={20} />
              Notifications
            </h2>
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
              3
            </span>
          </div>

          <ul className="space-y-3 text-sm text-slate-600">
            <li>New recruitment request</li>
            <li>Note validated</li>
            <li>Scheduled appointment</li>
          </ul>
        </div>

        <div className="backdrop-blur-xl bg-white/60 p-6 rounded-3xl shadow-lg border border-white/30">
          <h2 className="font-semibold text-lg flex items-center gap-2 mb-6">
            <Activity size={20} />
            Recent activity
          </h2>

          <ul className="space-y-3 text-sm text-slate-600">
            <li>✔ Employee added</li>
            <li>✔ Salary generated</li>
            <li>✔ Modified profile</li>
          </ul>
        </div>

        <div className="backdrop-blur-xl bg-white/60 p-6 rounded-3xl shadow-lg border border-white/30">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 font-semibold text-lg">
              <CalendarDays size={20} />
              Calendar
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => changeMonth(-1)}
                className="p-2 rounded-xl hover:bg-white/70 transition shadow-sm"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-sm font-semibold px-3 py-1 rounded-xl bg-white/70 shadow">
                {monthLabel}
              </span>

              <button
                onClick={() => changeMonth(1)}
                className="p-2 rounded-xl hover:bg-white/70 transition shadow-sm"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* WEEK DAYS */}
          <div className="grid grid-cols-7 text-xs text-slate-400 mb-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className="text-center">
                {d}
              </div>
            ))}
          </div>

          {/* DAYS */}
          <div className="grid grid-cols-7 gap-2 text-sm">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={'empty-' + i} />
            ))}

            {calendarDays.map((day) => {
              const isToday = isCurrentMonth && day === todayNumber;

              return (
                <div
                  key={day}
                  className={`
                h-9 flex items-center justify-center rounded-xl
                transition cursor-default
                ${
                  isToday
                    ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white font-semibold shadow-md scale-105'
                    : 'hover:bg-white/70'
                }
              `}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/60 p-6 rounded-3xl shadow-lg border border-white/30">
          <h2 className="font-semibold text-lg flex items-center gap-2 mb-6">
            <CheckCircle2 size={20} />
            Upcoming events
          </h2>

          <ul className="space-y-4 text-sm">
            <li className="flex justify-between items-center">
              <span>HR meeting</span>
              <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">
                Tomorrow
              </span>
            </li>

            <li className="flex justify-between items-center">
              <span>Payroll validation</span>
              <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                28 Févr.
              </span>
            </li>

            <li className="flex justify-between items-center">
              <span>Candidate interview</span>
              <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded-full">
                25 Févr.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
