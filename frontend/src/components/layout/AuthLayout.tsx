import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Building2, ShieldCheck, HardHat, TrendingUp } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export const AuthLayout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex w-full bg-app-bgLight dark:bg-app-bgDark transition-colors">
      {/* Left Pane - Branding & Graphic Showcase */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 text-white relative flex-col justify-between p-12 overflow-hidden border-r border-slate-800">
        {/* Background Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />

        {/* Top Header Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white shadow-md">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              BuildOps<span className="text-brand">AI</span>
            </h1>
            <p className="text-xs text-slate-400 font-medium">Enterprise Construction Intelligence</p>
          </div>
        </div>

        {/* Center Graphic Showcase */}
        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/20 border border-brand/40 text-brand text-xs font-semibold">
            <HardHat className="w-3.5 h-3.5" /> Next-Gen Site Operations & Safety
          </div>
          <h2 className="text-3xl font-extrabold leading-tight text-slate-100">
            Real-time Construction Analytics, Budget Control & Predictive Risk Management.
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Empower your field engineers, project managers, and executives with automated compliance, blueprint versioning, and financial forecasting built for scale.
          </p>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-3.5 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-slate-200">ISO Safety Verified</h4>
                <p className="text-[10px] text-slate-400">Zero incident workflow</p>
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-brand shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-slate-200">Budget Precision</h4>
                <p className="text-[10px] text-slate-400">Live variance tracking</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-slate-500 flex justify-between items-center">
          <span>&copy; {new Date().getFullYear()} BuildOps AI Technologies. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="#" className="hover:underline">Privacy</Link>
            <Link to="#" className="hover:underline">Terms</Link>
            <Link to="#" className="hover:underline">Security</Link>
          </div>
        </div>
      </div>

      {/* Right Pane - Auth Form Container */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 relative">
        <div className="flex justify-between items-center w-full">
          <div className="lg:hidden flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand text-white">
              <Building2 className="w-4 h-4" />
            </div>
            <span className="text-base font-extrabold text-slate-900 dark:text-white">BuildOps<span className="text-brand">AI</span></span>
          </div>

          <button
            onClick={toggleTheme}
            className="ml-auto p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <div className="w-full max-w-md mx-auto my-auto py-8">
          <Outlet />
        </div>

        <div className="text-center text-xs text-slate-400 lg:hidden">
          &copy; {new Date().getFullYear()} BuildOps AI Technologies.
        </div>
      </div>
    </div>
  );
};
