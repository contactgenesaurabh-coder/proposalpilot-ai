import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText, Sparkles, Save, Download, ChevronRight, ChevronLeft,
  BookOpen, Wand2, Type, AlignLeft, Scissors, Maximize2,
  Minimize2, RotateCcw, CheckCircle, AlertCircle, Loader2,
  Copy, Check, FileDown, FileSpreadsheet
} from 'lucide-react';
import { ProposalDraft, ProposalTemplate, Citation } from '../types';

interface ProposalEditorProps {
  draft: ProposalDraft;
  template: ProposalTemplate;
  onUpdateDraft: (draft: ProposalDraft) => void;
  onProceedToReview: () => void;
  userTier: string;
}

const AI_ACTIONS = [
  { id: 'improve', label: 'Improve Writing', icon: Wand2 },
  { id: 'expand', label: 'Expand', icon: Maximize2 },
  { id: 'condense', label: 'Condense', icon: Minimize2 },
  { id: 'simplify', label: 'Simplify', icon: Scissors },
  { id: 'scientific', label: 'Scientific Tone', icon: Type },
  { id: 'innovation', label: 'Improve Innovation', icon: Sparkles },
  { id: 'methodology', label: 'Improve Methodology', icon: FileText },
  { id: 'grammar', label: 'Fix Grammar', icon: CheckCircle },
];

export default function ProposalEditor({ draft, template, onUpdateDraft, onProceedToReview, userTier }: ProposalEditorProps) {
  const [activeSection, setActiveSection] = useState(template.sections[0]?.id || '');
  const [sectionText, setSectionText] = useState(draft.sections[activeSection] || '');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showCitations, setShowCitations] = useState(false);
  const [searchCitations, setSearchCitations] = useState('');
  const [citations, setCitations] = useState<Citation[]>(draft.citations);

  const currentSection = template.sections.find(s => s.id === activeSection);
  const wordCount = sectionText.split(/\s+/).filter(Boolean).length;
  const progress = Math.round((Object.keys(draft.sections).length / template.sections.length) * 100);

  const updateSection = useCallback((text: string) => {
    setSectionText(text);
    const updated = {
      ...draft,
      sections: { ...draft.sections, [activeSection]: text },
      updatedAt: new Date().toISOString(),
      progress: Math.round((Object.keys({ ...draft.sections, [activeSection]: text }).length / template.sections.length) * 100)
    };
    onUpdateDraft(updated);
  }, [draft, activeSection, onUpdateDraft, template.sections.length]);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/generate-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: draft.title,
          agency: draft.agency,
          discipline: draft.discipline,
          sectionId: activeSection,
          sectionTitle: currentSection?.title,
          wordLimit: currentSection?.wordLimit,
          existingSections: draft.sections,
          promptNotes: ''
        })
      });
      const data = await res.json();
      if (data.success) {
        updateSection(data.sectionText);
      }
    } catch (err) {
      console.error('Generation failed:', err);
    }
    setGenerating(false);
  };

  const handleAIAction = async (actionId: string) => {
    if (!sectionText.trim()) return;
    setGenerating(true);
    try {
      const res = await fetch('/api/ai-rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: sectionText,
          action: actionId,
          discipline: draft.discipline,
          agency: draft.agency
        })
      });
      const data = await res.json();
      if (data.success) {
        updateSection(data.rewrittenText);
      }
    } catch (err) {
      console.error('AI action failed:', err);
    }
    setGenerating(false);
  };

  const handleFindCitations = async () => {
    if (!sectionText.trim()) return;
    setGenerating(true);
    try {
      const res = await fetch('/api/find-citations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: sectionText, style: 'Vancouver' })
      });
      const data = await res.json();
      if (data.success) {
        setCitations(prev => [...prev, ...data.citations]);
        const updated = { ...draft, citations: [...draft.citations, ...data.citations] };
        onUpdateDraft(updated);
      }
    } catch (err) {
      console.error('Citation search failed:', err);
    }
    setGenerating(false);
    setShowCitations(true);
  };

  const handleExport = (format: string) => {
    const content = generateExportContent(draft, template, format);
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${draft.title.replace(/[^a-zA-Z0-9]/g, '_')}.${format === 'markdown' ? 'md' : format === 'latex' ? 'tex' : 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(sectionText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Progress Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{draft.title}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">{template.name} • {draft.agency}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-slate-500 dark:text-slate-400">Overall Progress</p>
              <p className="text-lg font-bold text-indigo-600">{progress}%</p>
            </div>
            <div className="w-12 h-12 relative">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="none" className="text-slate-100 dark:text-slate-700" />
                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="none"
                  className="text-indigo-600"
                  strokeDasharray={`${progress * 1.26} 126`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div className="h-full bg-indigo-600 rounded-full" animate={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Section Navigator */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-xl p-4 sticky top-20">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              Proposal Sections
            </h3>
            <div className="space-y-1">
              {template.sections.map((section, idx) => {
                const isActive = section.id === activeSection;
                const hasContent = !!draft.sections[section.id];
                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveSection(section.id);
                      setSectionText(draft.sections[section.id] || '');
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition flex items-center gap-2 ${
                      isActive
                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      hasContent
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                    }`}>
                      {hasContent ? <CheckCircle className="w-3 h-3" /> : idx + 1}
                    </span>
                    <span className="flex-1 truncate">{section.title}</span>
                    {hasContent && (
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                        {draft.sections[section.id].split(/\s+/).filter(Boolean).length}w
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <button
                onClick={onProceedToReview}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Proceed to Review
              </button>
            </div>
          </div>
        </div>

        {/* Center: Editor */}
        <div className="lg:col-span-2">
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">{currentSection?.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{currentSection?.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  wordCount > (currentSection?.wordLimit || 0) * 0.95
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
                    : wordCount > (currentSection?.wordLimit || 0) * 0.8
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                }`}>
                  {wordCount} / {currentSection?.wordLimit} words
                </span>
              </div>
            </div>

            {/* AI Actions Bar */}
            <div className="flex flex-wrap gap-2 mb-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5"
              >
                {generating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                AI Generate
              </button>
              {AI_ACTIONS.map(action => (
                <button
                  key={action.id}
                  onClick={() => handleAIAction(action.id)}
                  disabled={generating || !sectionText.trim()}
                  className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-600 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg transition flex items-center gap-1.5 disabled:opacity-40"
                >
                  <action.icon className="w-3 h-3" />
                  {action.label}
                </button>
              ))}
              <button
                onClick={handleFindCitations}
                disabled={generating || !sectionText.trim()}
                className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-600 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg transition flex items-center gap-1.5 disabled:opacity-40"
              >
                <BookOpen className="w-3 h-3" />
                Find Citations
              </button>
            </div>

            {/* Text Editor */}
            <textarea
              value={sectionText}
              onChange={(e) => updateSection(e.target.value)}
              placeholder={`Write your ${currentSection?.title.toLowerCase()} here... Or click AI Generate to create it automatically.`}
              className="w-full h-96 p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none leading-relaxed"
            />

            {/* Editor Footer */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="px-3 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1.5 transition"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <div className="relative group">
                  <button className="px-3 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1.5 transition">
                    <FileDown className="w-3 h-3" />
                    Export
                  </button>
                  <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg p-2 min-w-[120px]">
                    {['Markdown', 'LaTeX', 'Plain Text'].map(fmt => (
                      <button
                        key={fmt}
                        onClick={() => handleExport(fmt.toLowerCase().replace(' ', ''))}
                        className="w-full text-left px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded transition"
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const idx = template.sections.findIndex(s => s.id === activeSection);
                    if (idx > 0) {
                      setActiveSection(template.sections[idx - 1].id);
                      setSectionText(draft.sections[template.sections[idx - 1].id] || '');
                    }
                  }}
                  disabled={template.sections[0]?.id === activeSection}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg disabled:opacity-40 flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-3 h-3" />
                  Previous
                </button>
                <button
                  onClick={() => {
                    const idx = template.sections.findIndex(s => s.id === activeSection);
                    if (idx < template.sections.length - 1) {
                      setActiveSection(template.sections[idx + 1].id);
                      setSectionText(draft.sections[template.sections[idx + 1].id] || '');
                    }
                  }}
                  disabled={template.sections[template.sections.length - 1]?.id === activeSection}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg disabled:opacity-40 flex items-center gap-1.5"
                >
                  Next
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Citations Panel */}
          <AnimatePresence>
            {showCitations && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="glass-card rounded-xl p-4 mt-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    Verified References ({citations.length})
                  </h3>
                  <button
                    onClick={() => setShowCitations(false)}
                    className="text-xs text-slate-400 hover:text-slate-600"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {citations.map(cit => (
                    <div key={cit.id} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-xs">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-bold text-slate-700 dark:text-slate-300">{cit.title}</p>
                          <p className="text-slate-500 dark:text-slate-400 mt-0.5">{cit.authors} ({cit.year}) • {cit.journal}</p>
                          {cit.doi && (
                            <a href={`https://doi.org/${cit.doi}`} target="_blank" rel="noopener" className="text-indigo-600 hover:underline mt-1 inline-block">
                              DOI: {cit.doi}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function generateExportContent(draft: ProposalDraft, template: ProposalTemplate, format: string): string {
  if (format === 'markdown') {
    let md = `# ${draft.title}\n\n`;
    md += `**Agency:** ${draft.agency}\n`;
    md += `**Discipline:** ${draft.discipline}\n`;
    md += `**Duration:** ${draft.duration} months\n\n`;
    md += `---\n\n`;
    template.sections.forEach(section => {
      md += `## ${section.title}\n\n`;
      md += `${draft.sections[section.id] || '*[To be written]*'}\n\n`;
    });
    if (draft.citations.length > 0) {
      md += `## References\n\n`;
      draft.citations.forEach((cit, i) => {
        md += `${i + 1}. ${cit.authors} (${cit.year}). ${cit.title}. *${cit.journal}*. ${cit.volume}. https://doi.org/${cit.doi}\n`;
      });
    }
    return md;
  }

  if (format === 'latex') {
    let tex = `\documentclass{article}\n\begin{document}\n\title{${draft.title}}\n\maketitle\n\n`;
    template.sections.forEach(section => {
      tex += `\section{${section.title}}\n${draft.sections[section.id] || ''}\n\n`;
    });
    tex += `\end{document}`;
    return tex;
  }

  // Plain text
  let text = `${draft.title.toUpperCase()}\n`;
  text += `${'='.repeat(draft.title.length)}\n\n`;
  template.sections.forEach(section => {
    text += `${section.title.toUpperCase()}\n`;
    text += `${'-'.repeat(section.title.length)}\n`;
    text += `${draft.sections[section.id] || ''}\n\n`;
  });
  return text;
}