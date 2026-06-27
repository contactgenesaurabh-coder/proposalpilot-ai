import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Mail, Shield, Sparkles, ArrowRight } from 'lucide-react';

interface LoginGateProps {
  onLogin: (email: string) => void;
}

export default function LoginGate({ onLogin }: LoginGateProps) {
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [error, setError] = useState('');

  const generateOtp = () => {
    if (!email.includes('@') || email.length < 5) {
      setError('Please enter a valid email address');
      return;
    }
    const code = Math.floor(10000 + Math.random() * 90000).toString();
    setGeneratedOtp(code);
    setOtpSent(true);
    setError('');
  };

  const verifyOtp = () => {
    if (otp === generatedOtp) {
      onLogin(email);
    } else {
      setError('Invalid OTP code. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-600/20"
          >
            <Award className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            ProposalPilot <span className="text-indigo-600">AI</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono uppercase tracking-widest">
            National Research Gateway
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-card rounded-2xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50">
          {!otpSent ? (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Secure Login</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  For registered investigators. Verification supervised by Dr. Saurabh Shukla.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    Authorized Email ID
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. researcher@institute.res.in"
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-rose-500 font-medium"
                  >
                    {error}
                  </motion.p>
                )}

                <button
                  onClick={generateOtp}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
                >
                  Generate 5-Digit OTP Code
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Verify OTP</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  OTP sent to <span className="font-semibold text-indigo-600">{email}</span>
                </p>
                <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                  <p className="text-sm text-amber-800 dark:text-amber-200 font-mono font-bold text-center">
                    Your Code: {generatedOtp}
                  </p>
                  <p className="text-xs text-amber-600 dark:text-amber-400 text-center mt-1">
                    (In production, this would be emailed to you)
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    Enter 5-Digit Code
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 5))}
                    placeholder="00000"
                    maxLength={5}
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white text-center font-mono text-lg tracking-widest placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-rose-500 font-medium"
                  >
                    {error}
                  </motion.p>
                )}

                <button
                  onClick={verifyOtp}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
                >
                  <Shield className="w-4 h-4" />
                  Verify & Access Dashboard
                </button>

                <button
                  onClick={() => { setOtpSent(false); setOtp(''); setError(''); }}
                  className="w-full py-2 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition"
                >
                  Back to Email Entry
                </button>
              </div>
            </>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2 text-xs text-slate-400">
            <Shield className="w-3 h-3 text-emerald-500" />
            <span>Secure National Research Gateway for Indian Scientific Investigators</span>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { icon: Sparkles, label: 'AI Writing', desc: 'Gemini-powered' },
            { icon: Shield, label: 'Verified Citations', desc: 'CrossRef + PubMed' },
            { icon: Award, label: 'Quality Review', desc: 'Peer simulation' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="text-center p-3 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm"
            >
              <feature.icon className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{feature.label}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}