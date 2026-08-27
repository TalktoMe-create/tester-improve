import React, { useState } from 'react';
import { X, CheckCircle2, Sparkles, TrendingUp, Bell, BarChart2 } from 'lucide-react';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181c21]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        id="get-started-modal"
        className="bg-[#ffffff] rounded-2xl border border-[#dfe2e9] shadow-2xl w-full max-w-lg overflow-hidden p-6 sm:p-8"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#2962ff] text-white flex items-center justify-center font-bold">
              TV
            </div>
            <span className="font-bold text-lg text-[#181c21]">TradingView Pro</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737687] hover:text-[#181c21] hover:bg-[#f1f4fb]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#089981]/15 text-[#089981] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#181c21]">Welcome to TradingView!</h3>
            <p className="text-sm text-[#434656] max-w-xs mx-auto">
              We've activated your full market access for <strong>{email}</strong>. Enjoy zero-latency live feeds and custom watchlists.
            </p>
            <button
              onClick={onClose}
              className="bg-[#2962ff] text-white rounded-lg px-6 py-2.5 text-sm font-semibold hover:bg-[#0049db] transition-colors"
            >
              Start Exploring Markets
            </button>
          </div>
        ) : (
          <div>
            <h3 className="text-2xl font-bold text-[#181c21] tracking-tight">
              Unlock the World's Financial Markets
            </h3>
            <p className="text-sm text-[#737687] mt-1 mb-6">
              Join millions of traders and investors tracking real-time charts, macro data, and actionable ideas.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-sm text-[#434656]">
                <Sparkles className="w-5 h-5 text-[#2962ff] shrink-0 mt-0.5" />
                <span>Zero-latency streaming prices for US Equities, World Indices, & Crypto.</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#434656]">
                <TrendingUp className="w-5 h-5 text-[#2962ff] shrink-0 mt-0.5" />
                <span>Advanced multi-timeframe candlestick analysis with 100+ indicators.</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#434656]">
                <Bell className="w-5 h-5 text-[#2962ff] shrink-0 mt-0.5" />
                <span>Instant price movement alerts and macroeconomic calendar notifications.</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#737687] mb-1.5">
                  Work or Personal Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f1f4fb] border border-[#dfe2e9] rounded-xl text-sm text-[#181c21] focus:bg-[#ffffff] focus:border-[#2962ff] focus:outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2962ff] hover:bg-[#0049db] text-white font-bold py-3 rounded-xl shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                Create Free Account
              </button>
            </form>

            <p className="text-[11px] text-[#737687] text-center mt-4">
              By proceeding, you agree to our Terms of Use, Privacy Policy, and Cookie preferences.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
