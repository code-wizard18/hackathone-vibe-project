import React from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function DepletionPredictor() {
  const { camps, selectedCampId, setSelectedCampId, calculateDepletion, setActiveTab } = useDisaster();
  const camp = camps.find(c => c.id === selectedCampId) || camps[0];

  if (!camp) return null;

  const entries = Object.entries(camp.resources || {});

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#F1F3F5]">
            Stock runway
          </h1>
          <p className="text-sm text-[#8B929E] mt-1">
            {camp.name} · {camp.population.toLocaleString()} people sheltered
          </p>
        </div>

        <button
          onClick={() => setActiveTab('barter')}
          className="px-3.5 py-2 rounded-md text-xs font-medium bg-[#F1F3F5] text-[#111315] hover:bg-[#DCE0E5] transition-colors self-start sm:self-auto"
        >
          Request stock transfer
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-[#262A30] pb-3">
        {camps.map(item => (
          <button
            key={item.id}
            onClick={() => setSelectedCampId(item.id)}
            className={`px-3 py-1.5 rounded-md text-xs transition-colors ${
              item.id === camp.id
                ? 'bg-[#1C2026] text-[#F1F3F5] font-medium'
                : 'text-[#8B929E] hover:text-[#F1F3F5]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto border border-[#262A30] rounded-lg bg-[#181B1F]">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#262A30] text-xs text-[#8B929E]">
              <th className="py-3 px-4 font-normal">Item</th>
              <th className="py-3 px-4 font-normal">On hand</th>
              <th className="py-3 px-4 font-normal">Safety floor</th>
              <th className="py-3 px-4 font-normal">Hourly use</th>
              <th className="py-3 px-4 font-normal">Runway</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262A30]">
            {entries.map(([key, res]) => {
              const info = calculateDepletion(res.currentStock, camp.population, res.dailyRate);
              return (
                <tr key={key}>
                  <td className="py-3.5 px-4 font-medium text-[#F1F3F5] capitalize">
                    {key}
                  </td>
                  <td className="py-3.5 px-4 text-[#C4C9D2] tabular-nums">
                    {res.currentStock.toLocaleString()} {res.unit}
                  </td>
                  <td className="py-3.5 px-4 text-[#8B929E] tabular-nums">
                    {res.safetyStock.toLocaleString()} {res.unit}
                  </td>
                  <td className="py-3.5 px-4 text-[#C4C9D2] tabular-nums">
                    {info.hourlyConsumption} {res.unit}/h
                  </td>
                  <td
                    className={`py-3.5 px-4 tabular-nums ${
                      info.hoursRemaining <= 12 ? 'text-[#E56B6F] font-medium' : 'text-[#C4C9D2]'
                    }`}
                  >
                    {info.hoursRemaining}h ({info.daysRemaining}d)
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}