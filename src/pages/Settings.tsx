import { useState } from 'react';
import { MailSettings } from './MailUserSeting';
import TemplateSettings from './TemplateSettings';
import { Mail, FileText } from 'lucide-react';

type Props = {
  token: string;
};

export const Settings = ({ token }: Props) => {
  const [activeTab, setActiveTab] = useState<'mail' | 'template'>('mail');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-8">Settings</h2>

        <nav className="flex flex-col gap-2">
          <button
            onClick={() => setActiveTab('mail')}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
              activeTab === 'mail' ? 'bg-blue-500' : 'hover:bg-slate-700'
            }`}
          >
            <Mail size={18} />
            Mail Settings
          </button>

          <button
            onClick={() => setActiveTab('template')}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
              activeTab === 'template' ? 'bg-blue-500' : 'hover:bg-slate-700'
            }`}
          >
            <FileText size={18} />
            Template Settings
          </button>
        </nav>
      </aside>

      {/* Contenu */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold">
              {activeTab === 'mail'
                ? 'Configuration Email'
                : 'Personnalisation des fiches de paie'}
            </h1>
            <p className="text-gray-500 text-sm">
              {activeTab === 'mail'
                ? 'Configurez votre envoi automatique de mails'
                : 'Personnalisez le design de vos fiches de paie'}
            </p>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-sm border p-6">
            {activeTab === 'mail' && <MailSettings token={token} />}
            {activeTab === 'template' && <TemplateSettings token={token} />}
          </div>
        </div>
      </main>
    </div>
  );
};
