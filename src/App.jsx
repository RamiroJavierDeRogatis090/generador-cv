import { useState, useEffect } from 'react';
import {
  Printer, RotateCcw, Sparkles, Plus, Trash2,
  Mail, Phone, MapPin, Globe, GitBranch, Share2,
  Briefcase, GraduationCap, FolderGit2, Code2, User
} from 'lucide-react';

const EMPTY_DATA = {
  personal: {
    fullName: '',
    role: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    github: '',
    linkedin: '',
    summary: '',
  },
  experience: [],
  projects: [],
  education: [],
  skills: [],
};

const SAMPLE_DATA = {
  personal: {
    fullName: 'John Doe',
    role: 'Full Stack Software Developer',
    email: 'john.doe@example.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    website: 'johndoe.dev',
    github: 'github.com/johndoe',
    linkedin: 'linkedin.com/in/johndoe',
    summary:
      'Desarrollador Full Stack con experiencia en el diseño y construcción de aplicaciones web modernas, escalables y orientadas al usuario. Apasionado por el código limpio, las arquitecturas modulares y la optimización de rendimiento.',
  },
  experience: [
    {
      id: 1,
      position: 'Frontend & Full Stack Developer',
      company: 'Acme Tech Solutions',
      period: '2023 - Presente',
      description:
        'Desarrollo de interfaces interactivas en React y TypeScript. Integración de APIs REST, optimización de tiempos de carga en un 35% y mantenimiento de componentes reutilizables.',
    },
    {
      id: 2,
      position: 'Junior Web Developer',
      company: 'StartUp Studio',
      period: '2021 - 2023',
      description:
        'Implementación de paneles administrativos responsivos, consultas SQL y automatización de reportes internos.',
    },
  ],
  projects: [
    {
      id: 1,
      name: 'CV Studio - Live Resume Builder',
      tech: 'React, Tailwind CSS, Vite',
      link: 'github.com/johndoe/cv-studio',
      description:
        'Aplicación web con vista previa en tiempo real, cambio dinámico de plantillas y temas, persistencia local y exportación limpia a PDF.',
    },
    {
      id: 2,
      name: 'TaskFlow Kanban Manager',
      tech: 'React, Node.js, PostgreSQL',
      link: 'github.com/johndoe/taskflow',
      description:
        'Gestor colaborativo de tareas con tableros arrastrables, filtros por prioridad y métricas de productividad.',
    },
  ],
  education: [
    {
      id: 1,
      degree: 'B.S. in Computer Science',
      institution: 'State University of Technology',
      period: '2018 - 2022',
    },
  ],
  skills: ['JavaScript (ES6+)', 'React', 'Node.js', 'SQL', 'HTML5 / CSS3', 'Tailwind CSS', 'Git / GitHub', 'REST APIs'],
};

const ACCENT_COLORS = [
  { name: 'Azul Ejecutivo', hex: '#1e3a8a' },
  { name: 'Esmeralda', hex: '#065f46' },
  { name: 'Pizarra', hex: '#1e293b' },
  { name: 'Índigo', hex: '#3730a3' },
  { name: 'Borgoña', hex: '#881337' },
];

export default function App() {
  const [cvData, setCvData] = useState(() => {
    const saved = localStorage.getItem('cv_builder_data_v2');
    return saved ? JSON.parse(saved) : SAMPLE_DATA;
  });

  const [template, setTemplate] = useState('modern');
  const [accent, setAccent] = useState(ACCENT_COLORS[0].hex);
  const [skillInput, setSkillInput] = useState('');
  const [activeTab, setActiveTab] = useState('edit');
  const [isPrinting, setIsPrinting] = useState(false);

  useEffect(() => {
    localStorage.setItem('cv_builder_data_v2', JSON.stringify(cvData));
  }, [cvData]);

  // Cuando isPrinting pasa a true, React renderiza SOLO la hoja del CV y dispara window.print()
  useEffect(() => {
    if (!isPrinting) return;

    const timer = setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [isPrinting]);

  const updatePersonal = (field, value) => {
    setCvData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const addItem = (section, newItem) => {
    setCvData((prev) => ({
      ...prev,
      [section]: [...prev[section], { id: Date.now(), ...newItem }],
    }));
  };

  const updateItem = (section, id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeItem = (section, id) => {
    setCvData((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    const trimmed = skillInput.trim();
    if (trimmed && !cvData.skills.includes(trimmed)) {
      setCvData((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  // Componente reutilizable de la hoja A4 del CV
  const ResumeSheet = () => (
    <div
      className={`bg-white text-slate-800 ${
        isPrinting
          ? 'w-full p-10'
          : 'w-full max-w-[210mm] min-h-[297mm] shadow-xl border border-slate-200 p-8 sm:p-10'
      }`}
    >
      {/* ENCABEZADO DEL CV */}
      <header
        className={`pb-5 mb-6 ${
          template === 'modern'
            ? 'border-b-2'
            : 'border-b border-slate-300 text-center'
        }`}
        style={{ borderColor: template === 'modern' ? accent : undefined }}
      >
        <h1
          className="text-3xl font-extrabold tracking-tight"
          style={{ color: template === 'modern' ? accent : '#0f172a' }}
        >
          {cvData.personal.fullName || 'Tu Nombre Completo'}
        </h1>
        {cvData.personal.role && (
          <p className="text-base font-medium text-slate-600 mt-1">
            {cvData.personal.role}
          </p>
        )}

        {/* Contacto */}
        <div
          className={`flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 mt-3 ${
            template === 'classic' ? 'justify-center' : ''
          }`}
        >
          {cvData.personal.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" style={{ color: accent }} />
              {cvData.personal.email}
            </span>
          )}
          {cvData.personal.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" style={{ color: accent }} />
              {cvData.personal.phone}
            </span>
          )}
          {cvData.personal.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" style={{ color: accent }} />
              {cvData.personal.location}
            </span>
          )}
          {cvData.personal.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" style={{ color: accent }} />
              {cvData.personal.website}
            </span>
          )}
          {cvData.personal.github && (
            <span className="flex items-center gap-1">
              <GitBranch className="w-3.5 h-3.5" style={{ color: accent }} />
              {cvData.personal.github}
            </span>
          )}
          {cvData.personal.linkedin && (
            <span className="flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5" style={{ color: accent }} />
              {cvData.personal.linkedin}
            </span>
          )}
        </div>
      </header>

      {/* RESUMEN */}
      {cvData.personal.summary && (
        <div className="mb-6">
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-2"
            style={{ color: accent }}
          >
            Perfil Profesional
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {cvData.personal.summary}
          </p>
        </div>
      )}

      {/* EXPERIENCIA */}
      {cvData.experience.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b border-slate-200"
            style={{ color: accent }}
          >
            Experiencia Laboral
          </h2>
          <div className="space-y-4">
            {cvData.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-sm text-slate-900">
                    {exp.position || 'Puesto'}
                  </h3>
                  <span className="text-xs font-medium text-slate-500">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-600 mb-1">
                  {exp.company}
                </p>
                {exp.description && (
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROYECTOS */}
      {cvData.projects.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b border-slate-200"
            style={{ color: accent }}
          >
            Proyectos Destacados
          </h2>
          <div className="space-y-3.5">
            {cvData.projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-sm text-slate-900">
                    {proj.name || 'Proyecto'}
                    {proj.tech && (
                      <span className="font-normal text-xs text-slate-500 ml-2">
                        ({proj.tech})
                      </span>
                    )}
                  </h3>
                  {proj.link && (
                    <span className="text-xs text-slate-500">{proj.link}</span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-xs text-slate-700 leading-relaxed mt-0.5">
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDUCACIÓN */}
      {cvData.education.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b border-slate-200"
            style={{ color: accent }}
          >
            Educación
          </h2>
          <div className="space-y-2.5">
            {cvData.education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">
                    {edu.degree || 'Título'}
                  </h3>
                  <p className="text-xs text-slate-600">{edu.institution}</p>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* HABILIDADES */}
      {cvData.skills.length > 0 && (
        <div>
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-2.5 pb-1 border-b border-slate-200"
            style={{ color: accent }}
          >
            Habilidades Técnicas
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {cvData.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-0.5 text-xs font-medium rounded border"
                style={{
                  borderColor: template === 'modern' ? `${accent}40` : '#cbd5e1',
                  backgroundColor: template === 'modern' ? `${accent}10` : '#f8fafc',
                  color: template === 'modern' ? accent : '#334155',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // MODO IMPRESIÓN: Renderiza ÚNICAMENTE la hoja del CV sin barra ni formulario
  if (isPrinting) {
    return (
      <div className="bg-white min-h-screen">
        <ResumeSheet />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
      {/* Barra superior */}
      <header className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold">
              CV
            </div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">CV Studio</h1>
              <p className="text-xs text-slate-500">Generador de Currículum en tiempo real</p>
            </div>
          </div>

          {/* Controles de diseño */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setTemplate('modern')}
                className={`px-2.5 py-1 rounded-md transition ${
                  template === 'modern' ? 'bg-white shadow text-slate-900' : 'text-slate-600'
                }`}
              >
                Moderna
              </button>
              <button
                type="button"
                onClick={() => setTemplate('classic')}
                className={`px-2.5 py-1 rounded-md transition ${
                  template === 'classic' ? 'bg-white shadow text-slate-900' : 'text-slate-600'
                }`}
              >
                Clásica ATS
              </button>
            </div>

            <div className="flex items-center gap-1.5 px-2">
              {ACCENT_COLORS.map((c) => (
                <button
                  type="button"
                  key={c.hex}
                  title={c.name}
                  onClick={() => setAccent(c.hex)}
                  className={`w-5 h-5 rounded-full transition-transform ${
                    accent === c.hex ? 'scale-125 ring-2 ring-offset-1 ring-slate-400' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCvData(SAMPLE_DATA)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              title="Cargar datos de ejemplo"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ejemplo</span>
            </button>

            <button
              type="button"
              onClick={() => setCvData(EMPTY_DATA)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-700 transition cursor-pointer"
              title="Limpiar todo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Limpiar</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPrinting(true)}
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg text-white shadow-sm hover:opacity-95 transition cursor-pointer"
              style={{ backgroundColor: accent }}
            >
              <Printer className="w-4 h-4" />
              Exportar PDF
            </button>
          </div>
        </div>

        {/* Pestañas móvil */}
        <div className="flex lg:hidden mt-3 border-t pt-2 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('edit')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md ${
              activeTab === 'edit' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Editar Datos
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md ${
              activeTab === 'preview' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Vista Previa CV
          </button>
        </div>
      </header>

      {/* Contenedor principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* COLUMNA IZQUIERDA: FORMULARIO */}
        <section
          className={`lg:col-span-5 space-y-5 ${
            activeTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* Datos Personales */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-3">
            <h2 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
              <User className="w-4 h-4 text-slate-500" /> Datos Personales
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Nombre completo"
                value={cvData.personal.fullName}
                onChange={(e) => updatePersonal('fullName', e.target.value)}
                className="sm:col-span-2 input-field"
              />
              <input
                type="text"
                placeholder="Título / Puesto objetivo"
                value={cvData.personal.role}
                onChange={(e) => updatePersonal('role', e.target.value)}
                className="sm:col-span-2 input-field"
              />
              <input
                type="email"
                placeholder="Email"
                value={cvData.personal.email}
                onChange={(e) => updatePersonal('email', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Teléfono"
                value={cvData.personal.phone}
                onChange={(e) => updatePersonal('phone', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Ubicación (Ciudad, País)"
                value={cvData.personal.location}
                onChange={(e) => updatePersonal('location', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Portfolio / Web"
                value={cvData.personal.website}
                onChange={(e) => updatePersonal('website', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="GitHub (ej. github.com/usuario)"
                value={cvData.personal.github}
                onChange={(e) => updatePersonal('github', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="LinkedIn (ej. linkedin.com/in/usuario)"
                value={cvData.personal.linkedin}
                onChange={(e) => updatePersonal('linkedin', e.target.value)}
                className="input-field"
              />
              <textarea
                rows={3}
                placeholder="Resumen profesional breve..."
                value={cvData.personal.summary}
                onChange={(e) => updatePersonal('summary', e.target.value)}
                className="sm:col-span-2 input-field resize-none"
              />
            </div>
          </div>

          {/* Experiencia */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
                <Briefcase className="w-4 h-4 text-slate-500" /> Experiencia
              </h2>
              <button
                type="button"
                onClick={() =>
                  addItem('experience', { position: '', company: '', period: '', description: '' })
                }
                className="text-xs flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Agregar
              </button>
            </div>
            {cvData.experience.map((exp) => (
              <div key={exp.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2 relative">
                <button
                  type="button"
                  onClick={() => removeItem('experience', exp.id)}
                  className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Puesto / Rol"
                  value={exp.position}
                  onChange={(e) => updateItem('experience', exp.id, 'position', e.target.value)}
                  className="input-field bg-white pr-8"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Empresa"
                    value={exp.company}
                    onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)}
                    className="input-field bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Período (ej. 2024 - 2026)"
                    value={exp.period}
                    onChange={(e) => updateItem('experience', exp.id, 'period', e.target.value)}
                    className="input-field bg-white"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Logros y responsabilidades..."
                  value={exp.description}
                  onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)}
                  className="input-field bg-white resize-none"
                />
              </div>
            ))}
          </div>

          {/* Proyectos */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
                <FolderGit2 className="w-4 h-4 text-slate-500" /> Proyectos Destacados
              </h2>
              <button
                type="button"
                onClick={() =>
                  addItem('projects', { name: '', tech: '', link: '', description: '' })
                }
                className="text-xs flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Agregar
              </button>
            </div>
            {cvData.projects.map((proj) => (
              <div key={proj.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2 relative">
                <button
                  type="button"
                  onClick={() => removeItem('projects', proj.id)}
                  className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Nombre del proyecto"
                  value={proj.name}
                  onChange={(e) => updateItem('projects', proj.id, 'name', e.target.value)}
                  className="input-field bg-white pr-8"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Tecnologías (React, Node...)"
                    value={proj.tech}
                    onChange={(e) => updateItem('projects', proj.id, 'tech', e.target.value)}
                    className="input-field bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Enlace repo / demo"
                    value={proj.link}
                    onChange={(e) => updateItem('projects', proj.id, 'link', e.target.value)}
                    className="input-field bg-white"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Descripción breve del proyecto..."
                  value={proj.description}
                  onChange={(e) => updateItem('projects', proj.id, 'description', e.target.value)}
                  className="input-field bg-white resize-none"
                />
              </div>
            ))}
          </div>

          {/* Educación */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 text-slate-500" /> Educación
              </h2>
              <button
                type="button"
                onClick={() => addItem('education', { degree: '', institution: '', period: '' })}
                className="text-xs flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Agregar
              </button>
            </div>
            {cvData.education.map((edu) => (
              <div key={edu.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2 relative">
                <button
                  type="button"
                  onClick={() => removeItem('education', edu.id)}
                  className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Carrera / Título"
                  value={edu.degree}
                  onChange={(e) => updateItem('education', edu.id, 'degree', e.target.value)}
                  className="input-field bg-white pr-8"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Institución"
                    value={edu.institution}
                    onChange={(e) => updateItem('education', edu.id, 'institution', e.target.value)}
                    className="input-field bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Período"
                    value={edu.period}
                    onChange={(e) => updateItem('education', edu.id, 'period', e.target.value)}
                    className="input-field bg-white"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Habilidades */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-3">
            <h2 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Code2 className="w-4 h-4 text-slate-500" /> Habilidades Técnicas
            </h2>
            <form onSubmit={handleAddSkill} className="flex gap-2">
              <input
                type="text"
                placeholder="Ej. React, SQL, Python..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                className="input-field flex-1"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                Añadir
              </button>
            </form>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {cvData.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="text-slate-400 hover:text-red-600 ml-0.5 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* COLUMNA DERECHA: VISTA PREVIA HOJA A4 */}
        <section
          className={`lg:col-span-7 flex justify-center ${
            activeTab === 'edit' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <ResumeSheet />
        </section>
      </main>

      <style>{`
        .input-field {
          width: 100%;
          padding: 0.5rem 0.75rem;
          font-size: 0.8125rem;
          border: 1px solid #cbd5e1;
          border-radius: 0.5rem;
          outline: none;
          transition: border-color 0.15s;
        }
        .input-field:focus {
          border-color: #3b82f6;
        }
      `}</style>
    </div>
  );
}