import React from 'react';
import { Menu, X } from 'lucide-react';
import { useDisaster } from '../context/DisasterContext';

export default function Navbar({ onToggleMobileMenu, mobileMenuOpen }) {
  const { stats, setActiveTab } = useDisaster();

  return (
    <header className="sticky top-0 z-30 h-14 bg-[#111315] border-b border-[#262A30] px-4 lg:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          aria-label="Toggle menu"
          className="lg:hidden p-1.5 rounded-md text-[#8B929E] hover:text-[#F1F3F5] hover:bg-[#181B1F]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <button
          onClick={() => setActiveTab('overview')}
          className="text-sm font-semibold tracking-tight text-[#F1F3F5]"
        >
          DisplaceOS
        </button>
        <span className="hidden sm:inline text-xs text-[#8B929E]">
          District relief desk
        </span>
      </div>

      <div className="flex items-center gap-5 text-xs text-[#8B929E] tabular-nums">
        <button
          onClick={() => setActiveTab('depletion')}
          className="hover:text-[#F1F3F5] transition-colors"
        >
          Low stock:{' '}
          <span className={stats.criticalCampsCount > 0 ? 'text-[#E56B6F] font-medium' : 'text-[#F1F3F5]'}>
            {stats.criticalCampsCount}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('silent')}
          className="hidden sm:inline hover:text-[#F1F3F5] transition-colors"
        >
          Overdue check-in:{' '}
          <span className={stats.silentCampsCount > 0 ? 'text-[#E5A96B] font-medium' : 'text-[#F1F3F5]'}>
            {stats.silentCampsCount}
          </span>
        </button>ssss
      </div>
    </header>
  );
}