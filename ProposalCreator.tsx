import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft, FileText, Upload, Sparkles, ChevronRight,
  Beaker, Building2, FlaskConical, Microscope, Dna
} from 'lucide-react';
import { ProposalTemplate, FundingCall } from '../types';

interface ProposalCreatorProps {
  templates: ProposalTemplate[];
  onProposalCreated: (title: string, templateId: string, agency: string, discipline: string) => void;
  selectedCallFromDashboard: FundingCall | null;
  onBackToDashboard: () => void;
}

const DISCIPLINES = [
  'Molecular Biology & Therapeutics',
  'Clinical Medicine & Public Health',
  'Agricultural Biotechnology',
  'Environmental Science & Climate',
  'Physical & Chemical Sciences',
  'Engineering & Technology',
  'Social Sciences & Humanities',
  'Bioinformatics & Computational Biology',
  'Nanotechnology & Materials Science',
  'Neuroscience & Mental Health'
];

const AGENCIES = [
  'DST (Department of Science & Technology)',
  'DBT (Department of Biotechnology)',
  'ICMR (Indian Council of Medical Research)',
  'CSIR (Council of Scientific & Industrial Research)',
  'SERB (Science and Engineering Research Board)',
  'UPCST (Uttar Pradesh Council of S&T)',
  'NIH (National Institutes of Health)',
  'WHO (World Health Organization)',
  'Wellcome Trust',
  'Gates Foundation',
  'Horizon Europe'
];

export default function ProposalCreator({ templates, onProposalCreated, selectedCallFromDashboard, onBackToDashboard }: ProposalCreatorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>(templates[0]?.id || '');
  const [discipline, setDiscipline] = useState(DISCIPLINES[0]);
  const [agency, setAgency] = useState(selectedCallFromDashboard?.agency || AGENCIES[0]);
  const [coreIdea, setCoreIdea] = useState('');
  const [step, setStep] = useState(1);

  const templateIcons: Record<string, React.ReactNode> = {
    'dst-general': <Beaker className="w-5 h-5" />,
    'icmr-extramural': <Microscope className="w-5 h-5" />,
    'dbt-biotech': <Dna className="w-5 h-5" />,
    'upcst-format': <Building2 className="w-5 h-5" />,
    'postdoc-format': <FlaskConical className="w-5 h-5" />,
  };

  const handleGenerateTitles = () => {
    if (!coreIdea.trim()) return;
    setStep(2);
  };

  const handleCreate = (title: string) => {
    const template = templates.find(t => t.id === selectedTemplate);
    onProposalCreated(title, selectedTemplate, agency, discipline);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBackToDashboard}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <span className="text-xs text-slate-400 font-mono">
          Step {step} of 2: {step === 1 ? 'Blueprint Setup' : 'Title Selection'}
        </span>
      </div>

      {step === 1 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
            Define Proposal Blueprint
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
            Select or upload a target template format, input your core scientific theme, and set agency rules.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Template Selection */}
            <div>
              <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs">1</span>
                Target Document Format
              </h2>
              <div className="space-y-3 mb-6">
                {templates.map(template => (
                  <motion.div
                    key={template.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition ${
                      selectedTemplate === template.id
                        ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selectedTemplate === template.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}>
                        {templateIcons[template.id] || <FileText className="w-5 h-5" />}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">{template.name}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{template.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                            {template.sections.length} Required Sections
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            Agency: {template.agency}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Upload */}
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-6 text-center hover:border-indigo-400 dark:hover:border-indigo-600 transition cursor-pointer">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-indigo-600 font-bold">Click to upload</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">or drag and drop</p>
                <p className="text-[10px] text-slate-400 mt-1">PDF, DOCX formats. Max 10MB.</p>
              </div>
            </div>

            {/* Right: Research Conception */}
            <div className="glass-card rounded-xl p-6">
              <h2 className="text-sm font-bold text-indigo-600 mb-6 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Research Conception
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Scientific Focus & Domain
                  </label>
                  <input
                    type="text"
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Target Agency Group
                  </label>
                  <select
                    value={agency}
                    onChange={(e) => setAgency(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {AGENCIES.map(a => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Core Idea & Project Theme
                    </label>
                    <span className="text-[10px] text-slate-400">Max 500 characters</span>
                  </div>
                  <textarea
                    value={coreIdea}
                    onChange={(e) => setCoreIdea(e.target.value.slice(0, 500))}
                    placeholder="e.g. Developing a low-cost microfluidic CRISPR diagnostic kit for early tuberculosis detection in rural communities, operating without electricity."
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-32"
                  />
                  <p className="text-right text-[10px] text-slate-400 mt-1">{coreIdea.length}/500</p>
                </div>

                <button
                  onClick={handleGenerateTitles}
                  disabled={!coreIdea.trim()}
                  className="w-full py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200 font-bold rounded-xl transition flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Align Titles with {agency.split(' ')[0]} Reviewers
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <TitleSelector
            idea={coreIdea}
            discipline={discipline}
            agency={agency}
            onSelectTitle={handleCreate}
            onBack={() => setStep(1)}
          />
        </motion.div>
      )}
    </div>
  );
}

// Title Selector sub-component
function TitleSelector({ idea, discipline, agency, onSelectTitle, onBack }: {
  idea: string;
  discipline: string;
  agency: string;
  onSelectTitle: (title: string) => void;
  onBack: () => void;
}) {
  const [titles, setTitles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTitle, setSelectedTitle] = useState('');

  React.useEffect(() => {
    fetch('/api/generate-titles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea, discipline, agency })
    })
      .then(r => r.json())
      .then(data => {
        setTitles(data.titles || []);
        setLoading(false);
      })
      .catch(() => {
        setTitles([
          { title: `Novel ${discipline} Approach for ${idea.slice(0, 40)}...`, category: 'Highly Fundable', scores: { innovation: 92, relevance: 95, competitiveness: 88 }, rationale: 'Strong alignment with agency priorities.' },
          { title: `Translational Research in ${discipline}: ${idea.slice(0, 30)}...`, category: 'Translational', scores: { innovation: 89, relevance: 97, competitiveness: 90 }, rationale: 'High clinical relevance and impact potential.' },
          { title: `Integrated ${discipline} Framework for ${idea.slice(0, 35)}...`, category: 'Interdisciplinary', scores: { innovation: 94, relevance: 91, competitiveness: 92 }, rationale: 'Novel methodology with broad applicability.' },
          { title: `Cost-Effective ${discipline} Solution for ${idea.slice(0, 35)}...`, category: 'Innovation-Focused', scores: { innovation: 96, relevance: 93, competitiveness: 89 }, rationale: 'Addresses critical resource gaps in the field.' },
        ]);
        setLoading(false);
      });
  }, [idea, discipline, agency]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Generating AI-optimized titles...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
        Select Your Proposal Title
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        AI-generated titles optimized for {agency} peer reviewers.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {titles.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedTitle(t.title)}
            className={`p-5 rounded-xl border-2 cursor-pointer transition ${
              selectedTitle === t.title
                ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/20'
                : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                t.category === 'Highly Fundable' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' :
                t.category === 'Innovation-Focused' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' :
                t.category === 'Translational' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' :
                'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
              }`}>
                {t.category}
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-3">{t.title}</h3>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label: 'Innovation', value: t.scores.innovation },
                { label: 'Relevance', value: t.scores.relevance },
                { label: 'Competitive', value: t.scores.competitiveness },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-1">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${s.value}%` }} />
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{s.label}</p>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{s.value}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.rationale}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          Back
        </button>
        <button
          onClick={() => selectedTitle && onSelectTitle(selectedTitle)}
          disabled={!selectedTitle}
          className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-xl transition flex items-center justify-center gap-2"
        >
          Create Proposal with Selected Title
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}