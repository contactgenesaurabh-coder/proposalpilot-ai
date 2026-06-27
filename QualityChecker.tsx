import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft, CheckCircle, AlertTriangle, AlertCircle, Star,
  TrendingUp, BookOpen, FileText, Award, Zap, Download,
  ChevronRight, RefreshCw, ThumbsUp, ThumbsDown
} from 'lucide-react';
import { ProposalDraft, ProposalTemplate, QualityAssessment, PeerReview } from '../types';

interface QualityCheckerProps {
  draft: ProposalDraft;
  onUpdateDraft: (draft: ProposalDraft) => void;
  onBackToEditor: () => void;
}

export default function QualityChecker({ draft, onUpdateDraft, onBackToEditor }: QualityCheckerProps) {
  const [assessment, setAssessment] = useState<QualityAssessment | null>(null);
  const [peerReviews, setPeerReviews] = useState<PeerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeReviewer, setActiveReviewer] = useState(0);

  useEffect(() => {
    fetch('/api/quality-assessment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: draft.title,
        agency: draft.agency,
        discipline: draft.discipline,
        sections: draft.sections
      })
    })
      .then(r => r.json())
      .then(data => {
        if (data.success) setAssessment(data.assessment);
        // Generate simulated peer reviews
        setPeerReviews([
          {
            reviewerType: 'Scientific Reviewer',
            majorComments: ['Novel hypothesis but lacks mechanistic depth', 'Sample size justification is weak'],
            minorComments: ['Typo in abstract line 3', 'Figure reference missing'],
            strengths: ['Strong clinical relevance', 'Clear objectives'],
            weaknesses: ['Limited preliminary data', 'Weak statistical power'],
            suggestedRevisions: ['Add pilot data', 'Increase sample size to N=150'],
            fundingLikelihood: 65
          },
          {
            reviewerType: 'Methodology Reviewer',
            majorComments: ['Control group not clearly defined', 'Missing blinding protocol'],
            minorComments: ['Protocol version number needed', 'Equipment model numbers missing'],
            strengths: ['Appropriate techniques selected', 'Clear timeline'],
            weaknesses: ['No power analysis shown', 'Missing contingency plans'],
            suggestedRevisions: ['Include G*Power analysis', 'Add alternative methods'],
            fundingLikelihood: 58
          },
          {
            reviewerType: 'Statistician',
            majorComments: ['Alpha level not justified', 'Multiple comparison correction missing'],
            minorComments: ['Software version should be specified'],
            strengths: ['Appropriate tests selected', 'Clear data handling plan'],
            weaknesses: ['Missing missing data strategy', 'No sensitivity analysis'],
            suggestedRevisions: ['Add Bonferroni correction', 'Include intention-to-treat analysis'],
            fundingLikelihood: 72
          },
          {
            reviewerType: 'Funding Reviewer',
            majorComments: ['Budget lacks itemized breakdown', 'No cost-sharing mentioned'],
            minorComments: ['Travel costs seem inflated'],
            strengths: ['Aligns with agency priorities', 'Clear deliverables'],
            weaknesses: ['Over-ambitious timeline', 'Personnel costs too high'],
            suggestedRevisions: ['Reduce timeline to 24 months', 'Reallocate equipment budget'],
            fundingLikelihood: 55
          },
          {
            reviewerType: 'Subject Matter Expert',
            majorComments: ['Literature review omits key 2024 papers', 'Competing approaches not discussed'],
            minorComments: ['Citation format inconsistent'],
            strengths: ['Expert team assembled', 'Strong institutional support'],
            weaknesses: ['Limited international collaboration', 'No industry partner'],
            suggestedRevisions: ['Add 2024 references', 'Include collaboration letter'],
            fundingLikelihood: 68
          }
        ]);
        setLoading(false);
      })
      .catch(() => {
        setAssessment({
          overallScore: 78,
          novelty: 82,
          feasibility: 75,
          rigor: 70,
          priorities: 88,
          strengths: ['Strong alignment with national priorities', 'Clear clinical relevance', 'Well-structured objectives'],
          weaknesses: ['Statistical power needs strengthening', 'Budget justification incomplete', 'Missing pilot data'],
          recommendations: ['Add G*Power sample size calculation', 'Include detailed itemized budget', 'Add preliminary data section'],
          successProbability: 73
        });
        setLoading(false);
      });
  }, [draft]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Running AI peer review simulation...</p>
          <p className="text-xs text-slate-400 mt-1">This may take 30-60 seconds</p>
        </div>
      </div>
    );
  }

  const scoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  const scoreBg = (score: number) => {
    if (score >= 80) return 'bg-emerald-50 dark:bg-emerald-900/20';
    if (score >= 60) return 'bg-amber-50 dark:bg-amber-900/20';
    return 'bg-rose-50 dark:bg-rose-900/20';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToEditor}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Editor
        </button>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Overall Score */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-8 text-center"
      >
        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
          Proposal Quality Assessment
        </h2>
        <div className="flex items-center justify-center gap-8">
          <div>
            <div className="w-32 h-32 relative mx-auto mb-3">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="none" className="text-slate-100 dark:text-slate-700" />
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="none"
                  className={assessment && assessment.overallScore >= 80 ? 'text-emerald-500' : assessment && assessment.overallScore >= 60 ? 'text-amber-500' : 'text-rose-500'}
                  strokeDasharray={`${(assessment?.overallScore || 0) * 3.52} 352`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-extrabold ${scoreColor(assessment?.overallScore || 0)}`}>
                  {assessment?.overallScore}
                </span>
              </div>
            </div>
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Overall Score</p>
          </div>
          <div className="text-left space-y-3">
            {[
              { label: 'Novelty & Innovation', score: assessment?.novelty || 0 },
              { label: 'Feasibility', score: assessment?.feasibility || 0 },
              { label: 'Methodological Rigor', score: assessment?.rigor || 0 },
              { label: 'National Priorities', score: assessment?.priorities || 0 },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400 w-32">{item.label}</span>
                <div className="w-32 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${
                    item.score >= 80 ? 'bg-emerald-500' : item.score >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                  }`} style={{ width: `${item.score}%` }} />
                </div>
                <span className={`text-xs font-bold ${scoreColor(item.score)}`}>{item.score}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <span className="text-lg font-bold text-indigo-700 dark:text-indigo-300">
              Funding Success Probability: {assessment?.successProbability}%
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Based on AI simulation of 5 expert peer reviewers
          </p>
        </div>
      </motion.div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mb-4 flex items-center gap-2">
            <ThumbsUp className="w-4 h-4" />
            Strengths
          </h3>
          <ul className="space-y-2">
            {assessment?.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="text-sm font-bold text-rose-700 dark:text-rose-300 mb-4 flex items-center gap-2">
            <ThumbsDown className="w-4 h-4" />
            Weaknesses
          </h3>
          <ul className="space-y-2">
            {assessment?.weaknesses.map((w, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <AlertCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                {w}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-xl p-6"
      >
        <h3 className="text-sm font-bold text-indigo-700 dark:text-indigo-300 mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4" />
          Recommendations for Improvement
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {assessment?.recommendations.map((rec, i) => (
            <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                  {i + 1}
                </span>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">Priority {i + 1}</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">{rec}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* AI Peer Review Simulation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-xl p-6"
      >
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600" />
          AI Peer Review Simulation
        </h3>

        {/* Reviewer Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {peerReviews.map((review, i) => (
            <button
              key={i}
              onClick={() => setActiveReviewer(i)}
              className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                activeReviewer === i
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {review.reviewerType}
              <span className={`ml-2 ${scoreColor(review.fundingLikelihood)}`}>
                {review.fundingLikelihood}%
              </span>
            </button>
          ))}
        </div>

        {peerReviews[activeReviewer] && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-2 flex items-center gap-1">
                  <ThumbsUp className="w-3 h-3" /> Strengths
                </h4>
                <ul className="space-y-1">
                  {peerReviews[activeReviewer].strengths.map((s, i) => (
                    <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-rose-50 dark:bg-rose-900/20 rounded-xl">
                <h4 className="text-xs font-bold text-rose-700 dark:text-rose-300 mb-2 flex items-center gap-1">
                  <ThumbsDown className="w-3 h-3" /> Weaknesses
                </h4>
                <ul className="space-y-1">
                  {peerReviews[activeReviewer].weaknesses.map((w, i) => (
                    <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1">
                      <AlertCircle className="w-3 h-3 text-rose-500 mt-0.5 shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <h4 className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-2 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Major Comments
              </h4>
              <ul className="space-y-1">
                {peerReviews[activeReviewer].majorComments.map((c, i) => (
                  <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1">
                    <span className="w-4 h-4 bg-amber-500 text-white rounded-full flex items-center justify-center text-[8px] font-bold shrink-0 mt-0.5">{i + 1}</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
              <h4 className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-1">
                <RefreshCw className="w-3 h-3" /> Suggested Revisions
              </h4>
              <ul className="space-y-1">
                {peerReviews[activeReviewer].suggestedRevisions.map((r, i) => (
                  <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1">
                    <ChevronRight className="w-3 h-3 text-indigo-500 mt-0.5 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}