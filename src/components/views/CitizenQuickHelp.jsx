import React, { useState } from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function CitizenQuickHelp() {
  const { camps, citizenRequests, submitCitizenQuickHelp } = useDisaster();
  const [type, setType] = useState('FOOD');
  const [campId, setCampId] = useState(camps[0]?.id || 'camp-alpha');
  const [urgency, setUrgency] = useState('HIGH');
  const [locationNote, setLocationNote] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    submitCitizenQuickHelp({
      type,
      campId,
      urgency,
      locationNote,
      details
    });
    setLocationNote('');
    setDetails('');
  };

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[#232A35]">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7D899B]">
          Field desk
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F3F5F8] mt-1">
          Citizen intake
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-5 rounded-xl bg-[#151A22] border border-[#232A35] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Need</label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          >
            <option value="FOOD">Food &amp; water</option>
            <option value="MEDICAL">Medical help</option>
            <option value="SHELTER">Shelter</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Nearest camp</label>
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
          <label className="block text-xs text-[#8A95A5] mb-1.5">Urgency</label>
          <select
            value={urgency}
            onChange={e => setUrgency(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          >
            <option value="STANDARD">Standard</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8A95A5] mb-1.5">Landmark / note</label>
          <input
            type="text"
            placeholder="Sector or tent row"
            value={locationNote}
            onChange={e => {
              setLocationNote(e.target.value);
              setDetails(e.target.value);
            }}
            className="w-full px-3 py-2 rounded-lg text-xs bg-[#0E1116] border border-[#28313E] text-[#F3F5F8]"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg text-xs font-medium bg-[#3B82F6] text-white hover:bg-[#2563EB] transition-colors"
        >
          Log request
        </button>
      </form><div className="rounded-xl bg-[#151A22] border border-[#232A35] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#232A35] flex items-center justify-between">
          <h2 className="text-sm font-medium text-[#F3F5F8]">Logged requests</h2>
          <span className="text-xs text-[#7D899B] tabular-nums">
            {citizenRequests.length} total
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#232A35] text-xs text-[#7D899B]">
                <th className="py-3 px-4 font-normal">ID</th>
                <th className="py-3 px-4 font-normal">Need</th>
                <th className="py-3 px-4 font-normal">Camp</th>
                <th className="py-3 px-4 font-normal">Urgency</th>
                <th className="py-3 px-4 font-normal text-right">Logged</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232A35]">
              {citizenRequests.map(req => {
                const urgencyTone =
                  req.urgency === 'CRITICAL'
                    ? 'text-[#F87171] font-medium'
                    : req.urgency === 'HIGH'
                    ? 'text-[#FBBF24]'
                    : 'text-[#8A95A5]';

                return (
                  <tr key={req.id} className="hover:bg-[#1B222C] transition-colors">
                    <td className="py-3.5 px-4 text-xs text-[#8A95A5] tabular-nums">
                      {req.id}
                    </td>
                    <td className="py-3.5 px-4 text-[#F3F5F8]">
                      <div>{req.categoryLabel || req.type}</div>
                      <div className="text-xs text-[#7D899B]">{req.locationNote}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#C4C9D2]">
                      {req.campName}
                    </td>
                    <td className={`py-3.5 px-4 text-xs capitalize ${urgencyTone}`}>
                      {String(req.urgency || 'STANDARD').toLowerCase()}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#7D899B] text-right tabular-nums">
                      {req.submittedAt}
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