import { useEffect, useState } from 'react';

type Template = {
  primaryColor?: string;
  secondaryColor?: string;
  textColor?: string;
  showLogo?: boolean;
  logoUrl?: string;
  watermarkText?: string;
  watermarkType?: string;
};

type Props = { token: string };

export default function TemplateSettings({ token }: Props) {
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/templates', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Erreur API');
        }

        const data = await res.json();
        setTemplate(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplate();
  }, [token]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setTemplate((prev) => ({
      ...prev!,
      [name]:
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSave = async () => {
    try {
      await fetch('http://localhost:3000/api/templates', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(template),
      });

      alert('Sauvegardé !');
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setTemplate((prev) => ({
        ...prev!,
        logoUrl: reader.result as string,
      }));
    };

    reader.readAsDataURL(file);
  };

  if (loading) return <p>Chargement...</p>;
  if (!template) return <p>Aucun template trouvé</p>;

  const generatePreviewHtml = (template: Template) => {
    return `
    <div style="font-family: Arial; padding:20px;">

      <h2 style="color:${template.primaryColor || '#000'}">
        BULLETIN DE PAIE
      </h2>

      ${
        template.showLogo && template.logoUrl
          ? `<img src="${template.logoUrl}" style="width:100px;" />`
          : ''
      }

      <div style="
        display:flex;
        gap:20px;
        margin-top:20px;
      ">
        <div style="
          border:1px solid black;
          padding:10px;
          background:${template.secondaryColor || '#eee'};
          width:50%;
        ">
          <strong>SALARIÉ</strong>
          <p>Nom: DUPONT</p>
          <p>Prénom: Jean</p>
        </div>

        <div style="
          border:1px solid black;
          padding:10px;
          background:${template.secondaryColor || '#eee'};
          width:50%;
        ">
          <strong>EMPLOYEUR</strong>
          <p>FarmUp</p>
        </div>
      </div>

      ${
        template.watermarkType === 'text'
          ? `<div style="
              position:absolute;
              top:40%;
              left:20%;
              opacity:0.1;
              font-size:40px;
            ">
              ${template.watermarkText || ''}
            </div>`
          : ''
      }

    </div>
  `;
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">
        Personnalisation de la fiche de paie
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* COLONNE GAUCHE */}
        <div className="bg-white shadow rounded-2xl p-6 space-y-6">
          <h3 className="text-lg font-medium">Apparence</h3>

          {/* Couleurs */}
          <div>
            <label className="block text-sm mb-1">Couleur principale</label>
            <input
              type="color"
              name="primaryColor"
              value={template.primaryColor || '#000000'}
              onChange={handleChange}
              className="w-16 h-10 border rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Couleur secondaire</label>
            <input
              type="color"
              name="secondaryColor"
              value={template.secondaryColor || '#ffffff'}
              onChange={handleChange}
              className="w-16 h-10 border rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Couleur du texte</label>
            <input
              type="color"
              name="textColor"
              value={template.textColor || '#000000'}
              onChange={handleChange}
              className="w-16 h-10 border rounded"
            />
          </div>
        </div>

        {/* COLONNE DROITE */}
        <div className="bg-white shadow rounded-2xl p-6 space-y-6">
          <h3 className="text-lg font-medium">Logo & Filigrane</h3>

          {/* Logo */}
          <div>
            <label className="flex items-center gap-2 text-sm mb-2">
              <input
                type="checkbox"
                name="showLogo"
                checked={template.showLogo || false}
                onChange={handleChange}
              />
              Afficher le logo
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="text-sm"
            />

            {template.logoUrl && (
              <div className="mt-4 border rounded-lg p-3 bg-gray-50 flex justify-center">
                <img src={template.logoUrl} className="h-20 object-contain" />
              </div>
            )}
          </div>

          {/* Filigrane */}
          <div>
            <label className="block text-sm mb-1">Filigrane (texte)</label>
            <input
              type="text"
              name="watermarkText"
              value={template.watermarkText || ''}
              onChange={handleChange}
              placeholder="Ex: CONFIDENTIEL"
              className="w-full border p-2 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Type de filigrane</label>
            <select
              name="watermarkType"
              value={template.watermarkType || 'none'}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
            >
              <option value="none">Aucun</option>
              <option value="text">Texte</option>
              <option value="logo">Logo</option>
            </select>
          </div>
        </div>
      </div>

      {/* ACTION */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow transition"
        >
          Enregistrer les modifications
        </button>
      </div>

      <div className="mt-10">
        <h3>Aperçu</h3>

        <div
          className="border p-4"
          dangerouslySetInnerHTML={{
            __html: generatePreviewHtml(template),
          }}
        />
      </div>
    </div>
  );
}
