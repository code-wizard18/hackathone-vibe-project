import React from 'react';
import { useDisaster } from '../context/DisasterContext';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'depletion', label: 'Stock runway' },
  { id: 'barter', label: 'Stock transfers' },
  { id: 'tokens', label: 'Clinic queue' },
  { id: 'citizen', label: 'Citizen requests' },
  { id: 'planner', label: 'Site layout' },
  { id: 'silent', label: 'Missed check-ins' },
  { id: 'volunteers', label: 'Volunteers' },
  { id: 'routes', label: 'Road status' }
];

export default function Sidebar({ mobileMenuOpen, onCloseMobileMenu }) {
  const { activeTab, setActiveTab } = useDisaster();

  const handleSelect = (id) => {
    setActiveTab(id);
    if (onCloseMobileMenu) onCloseMobileMenu();
  };

  return (
    <>
      {mobileMenuOpen && (
        <div
          onClick={onCloseMobileMenu}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-14 left-0 bottom-0 z-40 w-64 bg-[#111315] border-r border-[#262A30] px-3 py-5 overflow-y-auto transition-transform lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="space-y-0.5">
          {NAV_ITEMS.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? 'bg-[#1C2026] text-[#F1F3F5] font-medium'
                    : 'text-[#8B929E] hover:text-[#F1F3F5] hover:bg-[#16191D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}