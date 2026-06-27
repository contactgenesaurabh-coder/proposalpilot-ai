import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FundingCall, ProposalTemplate, ProposalDraft } from './types';
import { useAuth } from './hooks/useAuth';
import LoginGate from './components/LoginGate';
import Dashboard from './components/Dashboard';
import ProposalCreator from './components/ProposalCreator';
import ProposalEditor from './components/ProposalEditor';
import QualityChecker from './components/QualityChecker';
import {
  Award, BookOpen, FileText, CheckCircle, Moon, Sun,
  LogOut, Zap, Crown
} from 'lucide-react';

const DEFAULT_CALLS: FundingCall[] = [
  { id: "icmr-1", agency: "ICMR", title: "Extramural Grant: Operational Research in Public Health", deadline: "2026-08-31", budgetLimit: "₹50,00,000", description: "Focusing on low-cost translational interventions and maternal mortality reduction.", priorityAreas: ["Maternal Health", "One Health", "Public Health"], eligibility: "Indian scientists with MD/PhD" },
  { id: "dst-1", agency: "SERB / DST", title: "Core Research Grant (CRG)", deadline: "2026-09-15", budgetLimit: "₹65,00,000", description: "Supports individual researchers in frontier areas of Science and Engineering.", priorityAreas: ["Life Sciences", "Therapeutics", "Synthetic Biology"], eligibility: "Regular academic faculty" },
  { id: "dbt-1", agency: "DBT", title: "Climate Resilient Agriculture & Agro-Biotech", deadline: "2026-10-10", budgetLimit: "₹80,00,000", description: "Novel biotechnological solutions for crop improvement under stress.", priorityAreas: ["Bio-fortification", "Thermal Stress", "Precision Agriculture"], eligibility: "Indian academic institutions" },
  { id: "csir-1", agency: "CSIR", title: "Fast-Track Translational Project", deadline: "2026-07-25", budgetLimit: "₹1,20,00,000", description: "Pre-clinical drugs targeting antibiotic resistance and device validation.", priorityAreas: ["AMR", "Digital Health", "Point-of-Care"], eligibility: "Industry-academic collaborations" },
  { id: "upcst-1", agency: "UPCST", title: "S&T for Rural Development", deadline: "2026-08-15", budgetLimit: "₹20,00,000", description: "Clean water, agriculture, and health priorities in Uttar Pradesh.", priorityAreas: ["Rural S&T", "Health", "Agro-processing"], eligibility: "UP academic staff" },
  { id: "postdoc-1", agency: "Postdoc", title: "SERB National Post Doctoral Fellowship", deadline: "2026-07-30", budgetLimit: "₹25,00,000", description: "Prestigious postdoc for researchers under 35.", priorityAreas: ["Independent Research", "R&D", "Excellence"], eligibility: "Indian PhD holders under 35" },
  { id: "postdoc-2", agency: "Postdoc", title: "DBT Research Associateship", deadline: "2026-10-15", budgetLimit: "₹18,00,000", description: "Postdoctoral training in biotechnology and life sciences.", priorityAreas: ["Biotech", "Life Sciences", "Interdisciplinary"], eligibility: "PhD in Biotechnology" },
  { id: "nih-1", agency: "NIH", title: "R01 Research Project Grant", deadline: "2026-11-15", budgetLimit: "$2,50,000/year", description: "Infectious disease research with global health applications.", priorityAreas: ["Infectious Disease", "Global Health", "Translational"], eligibility: "Accredited institutions" },
  { id: "who-1", agency: "WHO", title: "TDR Tropical Disease Research", deadline: "2026-09-30", budgetLimit: "$1,50,000", description: "Research on infectious diseases of poverty.", priorityAreas: ["Disease Elimination", "Health Systems", "Implementation"], eligibility: "Endemic country institutions" },
  { id: "wellcome-1", agency: "Wellcome Trust", title: "Discovery Award", deadline: "2026-12-10", budgetLimit: "£3,00,000", description: "Bold innovative research transforming human health understanding.", priorityAreas: ["Fundamental Biology", "Clinical Innovation", "Public Health"], eligibility: "Established researchers" }
];

const DEFAULT_TEMPLATES: ProposalTemplate[] = [
  { id: "dst-general", name: "DST General Format", agency: "DST", description: "Standard template for Science and Engineering proposals.", sections: [
    { id: "abstract", title: "Abstract & Project Summary", wordLimit: 400, description: "Executive preview of the proposed work." },
    { id: "description", title: "Detailed Project Description", wordLimit: 1200, description: "Elaborate scientific concept and novel gap." },
    { id: "objectives", title: "Specific Objectives", wordLimit: 300, description: "Numbered objectives." },
    { id: "methodology", title: "Work Plan & Methodology", wordLimit: 2000, description: "Experimental setup and protocols." },
    { id: "gantt", title: "Timeline & Gantt Chart", wordLimit: 400, description: "Quarterly milestones." },
    { id: "budget", title: "Budget Rationale", wordLimit: 600, description: "Breakdown and justification." }
  ]},
  { id: "icmr-extramural", name: "ICMR Extramural Format", agency: "ICMR", description: "Official template for biomedical and public health research.", sections: [
    { id: "non-tech", title: "Non-Technical Lay Summary", wordLimit: 300, description: "Plain language summary." },
    { id: "background", title: "Background & Literature Review", wordLimit: 1000, description: "State-of-the-art review." },
    { id: "objectives", title: "Hypotheses & Objectives", wordLimit: 300, description: "Testable hypotheses." },
    { id: "methodology", title: "Research Design & Methodology", wordLimit: 2500, description: "Clinical trial design and assays." },
    { id: "stats", title: "Statistical Analysis", wordLimit: 500, description: "Sample size and power." },
    { id: "ethics", title: "Ethical Clearances", wordLimit: 400, description: "ICMR compliance details." },
    { id: "outcomes", title: "Translational Outcome", wordLimit: 500, description: "Public health value." }
  ]},
  { id: "dbt-biotech", name: "DBT Biotechnology R&D", agency: "DBT", description: "Template for molecular engineering and synthetic biology.", sections: [
    { id: "summary", title: "Project Synopsis", wordLimit: 350, description: "Brief background and goals." },
    { id: "objectives", title: "Objectives & Milestones", wordLimit: 300, description: "Discrete milestones." },
    { id: "justification", title: "Scientific Justification", wordLimit: 800, description: "National need relevance." },
    { id: "workplan", title: "Detailed R&D Work Plan", wordLimit: 2000, description: "Cloning and omics workflows." },
    { id: "biosafety", title: "Biosafety & Compliance", wordLimit: 400, description: "RCGM and GMO guidelines." },
    { id: "budget", title: "Itemized Budget", wordLimit: 600, description: "Reagents and sequencing costs." }
  ]},
  { id: "upcst-format", name: "UPCST S&T Format", agency: "UPCST", description: "Official UP Council of S&T format.", sections: [
    { id: "summary", title: "Project Abstract", wordLimit: 300, description: "Regional relevance." },
    { id: "objectives", title: "Direct Objectives", wordLimit: 250, description: "Target districts." },
    { id: "background", title: "State Status", wordLimit: 800, description: "Local background." },
    { id: "methodology", title: "Technical Methodology", wordLimit: 1500, description: "Work plan details." },
    { id: "budget", title: "Itemized Budget", wordLimit: 500, description: "Recurring and non-recurring." }
  ]},
  { id: "postdoc-format", name: "Postdoctoral Fellowship", agency: "Postdoc", description: "NPDF/DBT-RA fellowship format.", sections: [
    { id: "profile", title: "Academic Profile", wordLimit: 500, description: "PhD work and publications." },
    { id: "abstract", title: "Proposal Synopsis", wordLimit: 350, description: "Research plan summary." },
    { id: "background", title: "State-of-the-Art", wordLimit: 1000, description: "Global status and relevance." },
    { id: "workplan", title: "Work Plan & Methodology", wordLimit: 1800, description: "Experimental design." },
    { id: "outcomes", title: "Development & Deliverables", wordLimit: 400, description: "Career progression." }
  ]}
];

export default function App() {
  const { user, isLoggedIn, isAdmin, tier, limits, darkMode, setDarkMode, login, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'workspace' | 'review'>('dashboard');
  const [activeCalls] = useState<FundingCall[]>(DEFAULT_CALLS);
  const [templates] = useState<ProposalTemplate[]>(DEFAULT_TEMPLATES);
  const [selectedCall, setSelectedCall] = useState<FundingCall | null>(null);
  const [activeDraft, setActiveDraft] = useState<ProposalDraft | null>(null);
  const [proposals, setProposals] = useState<ProposalDraft[]>(() => {
    const stored = localStorage.getItem('pp_proposals');
    return stored ? JSON.parse(stored) : [];
  });

  const handleSelectCall = (call: FundingCall) => {
    setSelectedCall(call);
    setActiveTab('workspace');
    setActiveDraft(null);
  };

  const handleProposalCreated = (title: string, templateId: string, agency: string, discipline: string) => {
    const newDraft: ProposalDraft = {
      id: `prop-${Date.now()}`,
      templateId,
      title,
      agency,
      discipline,
      abstract: '',
      sections: {},
      citations: [],
      budget: { manpower: 1200000, equipment: 1500000, consumables: 1000000, travel: 300000, contingency: 200000 },
      duration: 36,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: 0
    };
    setActiveDraft(newDraft);
    const updated = [...proposals, newDraft];
    setProposals(updated);
    localStorage.setItem('pp_proposals', JSON.stringify(updated));
  };

  const handleUpdateDraft = (updated: ProposalDraft) => {
    setActiveDraft(updated);
    const updatedProposals = proposals.map(p => p.id === updated.id ? updated : p);
    setProposals(updatedProposals);
    localStorage.setItem('pp_proposals', JSON.stringify(updatedProposals));
  };

  const currentTemplate = activeDraft ? (templates.find(t => t.id === activeDraft.templateId) || templates[0]) : null;

  if (!isLoggedIn) return <LoginGate onLogin={login} />;

  return (
    <div className={`min-h-screen bg-[#f8fafc] dark:bg-slate-900 text-slate-900 dark:text-white flex flex-col font-sans transition-colors`}>
      <header className="h-16 flex items-center justify-between px-6 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-sm">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white tracking-tight text-sm block leading-none">
                ProposalPilot <span className="text-indigo-600">AI</span>
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono mt-0.5 tracking-wider uppercase">
                DST • DBT • SERB • ICMR • NIH • WHO
              </span>
            </div>
          </div>
          <nav className="flex gap-1 bg-slate-100 dark:bg-slate-700/50 p-1 rounded-xl">
            <button onClick={() => setActiveTab('dashboard')} className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 ${activeTab === 'dashboard' ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
              <BookOpen className="w-3.5 h-3.5" /><span className="hidden md:inline">Funding Portal</span>
            </button>
            <button onClick={() => setActiveTab('workspace')} className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 relative ${activeTab === 'workspace' ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
              <FileText className="w-3.5 h-3.5" /><span>Workspace</span>
              {activeDraft && <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse absolute top-1 right-1" />}
            </button>
            <button onClick={() => setActiveTab('review')} disabled={!activeDraft} className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 disabled:opacity-40 ${activeTab === 'review' ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
              <CheckCircle className="w-3.5 h-3.5" /><span>Peer Review</span>
            </button>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[11px] font-extrabold text-slate-800 dark:text-slate-200 max-w-[130px] truncate">{user?.email}</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                {isAdmin ? (
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    <Crown className="w-3 h-3 inline mr-1" />ADMIN
                  </span>
                ) : tier === 'pro' ? (
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    <Zap className="w-3 h-3 inline mr-1" />PRO
                  </span>
                ) : (
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400 border border-slate-200 dark:border-slate-600">FREE</span>
                )}
              </div>
            </div>
            <button onClick={logout} className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition" title="Sign Out">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
            {activeTab === 'dashboard' && (
              <Dashboard activeCalls={activeCalls} user={user} limits={limits} onSelectCall={handleSelectCall} onNewProposal={() => { setSelectedCall(null); setActiveTab('workspace'); setActiveDraft(null); }} proposals={proposals} />
            )}
            {activeTab === 'workspace' && (
              activeDraft && currentTemplate ? (
                <ProposalEditor draft={activeDraft} template={currentTemplate} onUpdateDraft={handleUpdateDraft} onProceedToReview={() => setActiveTab('review')} userTier={tier} />
              ) : (
                <ProposalCreator templates={templates} onProposalCreated={handleProposalCreated} selectedCallFromDashboard={selectedCall} onBackToDashboard={() => setActiveTab('dashboard')} />
              )
            )}
            {activeTab === 'review' && activeDraft && (
              <QualityChecker draft={activeDraft} onUpdateDraft={handleUpdateDraft} onBackToEditor={() => setActiveTab('workspace')} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 dark:text-slate-500">© 2026 Dr. Saurabh Shukla — ProposalPilot AI. Empowering global research excellence.</p>
          <div className="flex gap-4 text-[11px] text-slate-400 dark:text-slate-500">
            <span className="hover:text-slate-600 dark:hover:text-slate-300 transition cursor-pointer">DST Guidelines</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 transition cursor-pointer">ICMR Extramural</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 transition cursor-pointer">DBT e-Anusandhan</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 transition cursor-pointer">NIH Grants</span>
          </div>
        </div>
      </footer>
    </div>
  );
}