import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen, Search, Bookmark, Calendar, DollarSign, Users,
  TrendingUp, FileText, Sparkles, Clock, Award, Filter,
  ChevronRight, Star, Zap, Globe, Activity
} from 'lucide-react';
import { FundingCall, User, UsageLimits } from '../types';

interface DashboardProps {
  activeCalls: FundingCall[];
  user: User | null;
  limits: UsageLimits;
  onSelectCall: (call: FundingCall) => void;
  onNewProposal: () => void;
  proposals: any[];
}

export default function Dashboard({ activeCalls, user, limits, onSelectCall, onNewProposal, proposals }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgency, setSelectedAgency] = useState('All');
  const [bookmarkedCalls, setBookmarkedCalls] = useState<Set<string>>(() => {
    const stored = localStorage.getItem('pp_bookmarks');
    return stored ? new Set(JSON.parse(stored)) : new Set();
  });

  const agencies = ['All', 'ICMR', 'DBT', 'DST', 'CSIR', 'SERB', 'UPCST', 'Postdoc', 'NIH', 'WHO'];

  const filteredCalls = useMemo(() => {
    return activeCalls.filter(call => {
      const matchesSearch = !searchQuery || 
        call.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        call.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        call.priorityAreas.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesAgency = selectedAgency === 'All' || call.agency === selectedAgency;
      return matchesSearch && matchesAgency;
    });
  }, [activeCalls, searchQuery, selectedAgency]);

  const toggleBookmark = (id: string) => {
    const updated = new Set(bookmarkedCalls);
    if (updated.has(id)) updated.delete(id);
    else updated.add(id);
    setBookmarkedCalls(updated);
    localStorage.setItem('pp_bookmarks', JSON.stringify([...updated]));
  };

  const totalBudget = activeCalls.reduce((sum, call) => {
    const num = parseInt(call.budgetLimit.replace(/[^0-9]/g, ''));
    return sum + (isNaN(num) ? 0 : num);
  }, 0);

  const stats = [
    { label: 'Active Calls', value: activeCalls.length, icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { label: 'Total Budget Pool', value: `₹${(totalBudget / 10000000).toFixed(1)}Cr`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Avg. Approval', value: '22.4%', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Your Proposals', value: proposals.length, icon: FileText, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' },
  ];

  const usagePercent = user ? {
    proposals: Math.min(100, (user.usage.proposalsCreated / limits.maxProposals) * 100),
    ai: Math.min(100, (user.usage.aiRequestsToday / limits.maxAiRequestsPerDay) * 100),
    citations: Math.min(100, (user.usage.citationsSearchedToday / limits.maxCitationsPerDay) * 100),
  } : null;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 p-8 text-white"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0aDR2NGgtNHpNMzQgMzZoNHY0aC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold uppercase tracking-wider">Indian Funding Intelligence Hub</span>
          </div>
          <h1 className="text-3xl font-extrabold mb-2">Accelerate Indian Scientific Grants</h1>
          <p className="text-slate-300 text-sm max-w-xl mb-6">
            Generate fully compliant, submission-ready research proposals matching the specific layouts, word limits, and standards of DBT, DST, SERB, ICMR, and more.
          </p>
          <div className="flex gap-6 text-sm">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider">Active Calls</p>
              <p className="text-xl font-bold">{activeCalls.length} Open Calls</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider">Avg. Approval Rate</p>
              <p className="text-xl font-bold text-emerald-400">22.4% (AI Assisted)</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider">Total Budget Pool</p>
              <p className="text-xl font-bold text-amber-400">₹{(totalBudget / 10000000).toFixed(1)} Crores</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-xl p-4 hover:shadow-lg transition-shadow"
          >
            <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center mb-2`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <p className="text-lg font-extrabold text-slate-800 dark:text-white">{stat.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Usage Limits (for non-admin) */}
      {user && !user.isAdmin && usagePercent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-xl p-4"
        >
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Daily Usage
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Proposals', percent: usagePercent.proposals, used: user.usage.proposalsCreated, max: limits.maxProposals },
              { label: 'AI Requests', percent: usagePercent.ai, used: user.usage.aiRequestsToday, max: limits.maxAiRequestsPerDay },
              { label: 'Citations', percent: usagePercent.citations, used: user.usage.citationsSearchedToday, max: limits.maxCitationsPerDay },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 dark:text-slate-400">{item.label}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{item.used}/{item.max}</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percent}%` }}
                    className={`h-full rounded-full ${item.percent > 80 ? 'bg-rose-500' : item.percent > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Priority Match */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">National Priority Match</h2>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Verify scientific alignment against national health and biotechnological priorities.
        </p>
        <textarea
          placeholder="e.g. A non-invasive diagnostic kit using salivary biomarkers to detect oral cancer..."
          className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-20"
        />
        <button className="mt-3 w-full py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-sm transition flex items-center justify-center gap-2">
          <Activity className="w-4 h-4" />
          Analyze Priority Fit
        </button>
      </motion.div>

      {/* Funding Calls */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-indigo-600" />
            Active Agency Funding Calls
          </h2>
          <button
            onClick={onNewProposal}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            New Proposal
          </button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords, priority themes, maternal, crops, AMR..."
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {agencies.map(agency => (
              <button
                key={agency}
                onClick={() => setSelectedAgency(agency)}
                className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                  selectedAgency === agency
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {agency}
              </button>
            ))}
          </div>
        </div>

        {/* Calls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCalls.map((call, i) => (
            <motion.div
              key={call.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl p-5 hover:shadow-lg transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider rounded">
                  {call.agency}
                </span>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-xs text-rose-500 font-medium">
                    <Calendar className="w-3 h-3" />
                    Due: {call.deadline}
                  </span>
                  <button
                    onClick={() => toggleBookmark(call.id)}
                    className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition"
                  >
                    <Bookmark className={`w-4 h-4 ${bookmarkedCalls.has(call.id) ? 'fill-amber-500 text-amber-500' : 'text-slate-400'}`} />
                  </button>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                {call.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">
                {call.description}
              </p>

              <div className="mb-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Priority Alignment Focus</p>
                <div className="flex flex-wrap gap-1.5">
                  {call.priorityAreas.map(area => (
                    <span key={area} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] rounded-full">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                <div>
                  <p className="text-[10px] text-slate-400">Budget Threshold</p>
                  <p className="text-xs font-bold text-emerald-600">{call.budgetLimit}</p>
                </div>
                <button
                  onClick={() => onSelectCall(call)}
                  className="px-4 py-2 bg-slate-900 dark:bg-white dark:text-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition flex items-center gap-1.5"
                >
                  <FileText className="w-3 h-3" />
                  Write Proposal
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}