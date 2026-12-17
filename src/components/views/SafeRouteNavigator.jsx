import React, { useState } from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function SafeRouteNavigator() {
  const { routes } = useDisaster();
  const [filter, setFilter] = useState('all');

  const items = (routes || []).filter(route => {
    const state = String(route.status || 'open').toLowerCase();
    if (filter === 'open') return !state.includes('block') && !state.includes('closed');
    if (filter === 'blocked') return state.includes('block') || state.includes('closed');
    return true;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F1F3F5]">
          Road status
        </h1>
        <p className="text-sm text-[#8B929E] mt-1">
          Current corridor access between regional camps.
        </p>
      </div>

      <div className="flex gap-1.5 border-b border-[#262A30] pb-3">
        {[
          { id: 'all', label: 'All' },
          { id: 'open', label: 'Open' },
          { id: 'blocked', label: 'Blocked' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 rounded-md text-xs transition-colors ${
              filter === tab.id
                ? 'bg-[#1C2026] text-[#F1F3F5] font-medium'
                : 'text-[#8B929E] hover:text-[#F1F3F5]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto border border-[#262A30] rounded-lg bg-[#181B1F]">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#262A30] text-xs text-[#8B929E]">
              <th className="py-3 px-4 font-normal">Corridor</th>
              <th className="py-3 px-4 font-normal">Distance</th>
              <th className="py-3 px-4 font-normal">Note</th>
              <th className="py-3 px-4 font-normal">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262A30]">
            {items.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-6 px-4 text-xs text-[#8B929E]">
                  No routes match this filter.
                </td>
              </tr>
            ) : (
              items.map((route, idx) => {
                const state = String(route.status || 'open').toLowerCase();
                const isBlocked = state.includes('block') || state.includes('closed');
                return (
                  <tr key={route.id || idx}>
                    <td className="py-3.5 px-4 font-medium text-[#F1F3F5]">
                      {route.name || `${route.from || 'Origin'} → ${route.to || 'Camp'}`}
                    </td>
                    <td className="py-3.5 px-4 text-[#C4C9D2] tabular-nums">
                      {route.distanceKm ? `${route.distanceKm} km` : route.distance || '—'}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#8B929E]">
                      {route.hazard || route.notes || route.condition || 'Standard clearance'}
                    </td>
                    <td
                      className={`py-3.5 px-4 text-xs capitalize ${
                        isBlocked ? 'text-[#E56B6F] font-medium' : 'text-[#C4C9D2]'
                      }`}
                    >
                      {route.status || 'open'}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}