import React, { useState } from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function PriorityTokenSystem() {
  const { camps, tokens, generatePriorityToken, updateTokenStatus } = useDisaster();
  const [citizenName, setCitizenName] = useState('');
  const [campId, setCampId] = useState(camps[0]?.id || 'camp-alpha');
  const [serviceNeeded, setServiceNeeded] = useState('General checkup');
  const [clinicalUrgency, setClinicalUrgency] = useState('Moderate fever');
  const [isAcuteLifeThreat, setIsAcuteLifeThreat] = useState(false);

  const handleIssue = (e) => {
    e.preventDefault();
    generatePriorityToken({
      citizenName,
      campId,
      serviceNeeded,
      clinicalUrgency,
      isAcuteLifeThreat,
      demographicFactors: []
    });
    setCitizenName('');
    setIsAcuteLifeThreat(false);
  };

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[#232A35]">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7D899B]">
          Medical triage
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F3F5F8] mt-1">
          Clinic queue
        </h1>
      </div>

      <form
        onSubmit={handleIssue}
        className="p-5 rounded-xl bg-[#151A22] border border-[#232A35] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Patient name</label>
          <input
            type="text"
            placeholder="Optional"
            value={citizenName}
            onChange={e => setCitizenName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          />
        </div>

        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Camp</label>
          <select
            value={campId}
            onChange={e => setCampId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          >
            {camps.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Symptom / note</label>
          <input
            type="text"
            value={clinicalUrgency}
            onChange={e => {
              setClinicalUrgency(e.target.value);
              setServiceNeeded(e.target.value || 'Clinic visit');
            }}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          />
        </div>

        <label className="flex items-center gap-2 text-xs text-[#D7DDE6] py-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isAcuteLifeThreat}
            onChange={e => setIsAcuteLifeThreat(e.target.checked)}
            className="accent-[#3B82F6]"
          />
          Acute emergency (P1)
        </label>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg text-xs font-medium bg-[#3B82F6] text-white hover:bg-[#2563EB] transition-colors"
        >
          Issue token
        </button>
      </form><div className="rounded-xl bg-[#151A22] border border-[#232A35] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#232A35] flex items-center justify-between">
          <h2 className="text-sm font-medium text-[#F3F5F8]">Active tokens</h2>
          <span className="text-xs text-[#7D899B] tabular-nums">{tokens.length} total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#232A35] text-xs text-[#7D899B]">
                <th className="py-3 px-4 font-normal">Token</th>
                <th className="py-3 px-4 font-normal">Patient</th>
                <th className="py-3 px-4 font-normal">Bay</th>
                <th className="py-3 px-4 font-normal">Wait</th>
                <th className="py-3 px-4 font-normal text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232A35]">
              {tokens.map(tk => {
                const badgeColor =
                  tk.priority === 'P1'
                    ? 'text-[#F87171]'
                    : tk.priority === 'P2'
                    ? 'text-[#FBBF24]'
                    : 'text-[#8A95A5]';

                return (
                  <tr key={tk.id} className="hover:bg-[#1B222C] transition-colors">
                    <td className={`py-3.5 px-4 text-xs font-medium tabular-nums ${badgeColor}`}>
                      {tk.tokenNumber}
                    </td>
                    <td className="py-3.5 px-4 text-[#F3F5F8]">
                      <div>{tk.citizenName}</div>
                      <div className="text-xs text-[#7D899B]">{tk.serviceNeeded}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#C4C9D2]">
                      {tk.assignedBay}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#8A95A5] tabular-nums">
                      {tk.estimatedWaitMinutes}m
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {tk.status === 'waiting' ? (
                        <button
                          onClick={() => updateTokenStatus(tk.id, 'completed')}
                          className="px-2.5 py-1 rounded-md text-xs bg-[#1C232E] border border-[#28313E] text-[#D7DDE6] hover:bg-[#242D3B]"
                        >
                          Mark seen
                        </button>
                      ) : (
                        <span className="text-xs text-[#34D399] capitalize">{tk.status}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}