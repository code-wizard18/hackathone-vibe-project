import React, { useState } from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function CampLayoutPlanner() {
  const { camps, plannerState, updatePlannerState, approveCampLayoutPlan } = useDisaster();
  const [officerName, setOfficerName] = useState(plannerState.officerSignOffName || '');

  const handleSignOff = (e) => {
    e.preventDefault();
    approveCampLayoutPlan(officerName);
  };

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[#232A35]">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7D899B]">
          Site engineering
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F3F5F8] mt-1">
          Site layout
        </h1>
      </div>

      <div className="p-5 rounded-xl bg-[#151A22] border border-[#232A35] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Camp</label>
          <select
            value={plannerState.campId}
            onChange={e => updatePlannerState({ campId: e.target.value, approvedByOfficer: false })}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          >
            {camps.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Terrain</label>
          <select
            value={plannerState.terrain}
            onChange={e => updatePlannerState({ terrain: e.target.value, approvedByOfficer: false })}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          >
            <option value="flat">Flat ground</option>
            <option value="slope">Hill slope</option>
            <option value="terrace">River terrace</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Flood exposure</label>
          <select
            value={plannerState.floodRisk}
            onChange={e => updatePlannerState({ floodRisk: e.target.value, approvedByOfficer: false })}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          >
            <option value="low">Low</option>
            <option value="moderate">Moderate</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Usable area (sq m)</label>
          <input
            type="number"
            min="1000"
            step="500"
            value={plannerState.areaSqMeters}
            onChange={e => updatePlannerState({ areaSqMeters: Number(e.target.value), approvedByOfficer: false })}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8] tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl bg-[#151A22] border border-[#232A35] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#232A35]">
            <h2 className="text-sm font-medium text-[#F3F5F8]">Layout constraints</h2>
          </div>
          <div className="divide-y divide-[#232A35]">
            {(plannerState.hazardsFlagged || []).map(h => (
              <div key={h.id} className="px-5 py-4 flex items-start justify-between gap-4">
                <p className="text-xs text-[#D7DDE6] leading-relaxed">{h.message}</p>
                <span
                  className={`text-[11px] shrink-0 font-medium ${
                    h.severity === 'CRITICAL'
                      ? 'text-[#F87171]'
                      : h.severity === 'HIGH'
                      ? 'text-[#FBBF24]'
                      : 'text-[#8A95A5]'
                  }`}
                >
                  {h.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSignOff}
          className="p-5 rounded-xl bg-[#151A22] border border-[#232A35] space-y-4 self-start"
        >
          <h2 className="text-sm font-medium text-[#F3F5F8]">Officer sign-off</h2>
          <div>
            <label className="block text-xs text-[#8A95A5] mb-1.5">Field officer name</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={officerName}
              onChange={e => setOfficerName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
            />
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 rounded-lg text-xs font-medium bg-[#3B82F6] text-white hover:bg-[#2563EB] transition-colors"
          >
            Approve layout
          </button>
          {plannerState.approvedByOfficer && (
            <p className="text-xs text-[#34D399]">
              Signed by {plannerState.officerSignOffName} at {plannerState.approvedAt}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}