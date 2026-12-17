import React from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function OverviewDashboard() {
  const { camps, stats, setActiveTab, setSelectedCampId, calculateDepletion } = useDisaster();

  const openCamp = (campId) => {
    setSelectedCampId(campId);
    setActiveTab('depletion');
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#F1F3F5]">
            Relief overview
          </h1>
          <p className="text-sm text-[#8B929E] mt-1">
            Current headcount, water and ration runway across active camps.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActiveTab('citizen')}
            className="px-3.5 py-2 rounded-md text-xs font-medium bg-[#181B1F] border border-[#262A30] text-[#F1F3F5] hover:bg-[#22262C] transition-colors"
          >
            Log citizen request
          </button>
          <button
            onClick={() => setActiveTab('barter')}
            className="px-3.5 py-2 rounded-md text-xs font-medium bg-[#F1F3F5] text-[#111315] hover:bg-[#DCE0E5] transition-colors"
          >
            New stock transfer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#262A30] rounded-lg bg-[#181B1F] divide-y lg:divide-y-0 divide-x divide-[#262A30]">
        <div className="p-5">
          <div className="text-xs text-[#8B929E]">People sheltered</div>
          <div className="text-2xl font-semibold text-[#F1F3F5] mt-1.5 tabular-nums">
            {stats.totalPopulation.toLocaleString()}
          </div>
          <div className="text-xs text-[#8B929E] mt-1">
            {stats.capacityPercentage}% of {stats.totalMaxCapacity.toLocaleString()} capacity
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs text-[#8B929E]">Low stock (&lt; 12h)</div>
          <div className={`text-2xl font-semibold mt-1.5 tabular-nums ${stats.criticalCampsCount > 0 ? 'text-[#E56B6F]' : 'text-[#F1F3F5]'}`}>
            {stats.criticalCampsCount}
          </div>
          <div className="text-xs text-[#8B929E] mt-1">
            {stats.silentCampsCount} without recent check-in
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs text-[#8B929E]">Open transfers</div>
          <div className="text-2xl font-semibold text-[#F1F3F5] mt-1.5 tabular-nums">
            {stats.activeTransfersCount}
          </div>
          <div className="text-xs text-[#8B929E] mt-1">
            Between regional camps
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs text-[#8B929E]">Clinic queue</div>
          <div className="text-2xl font-semibold text-[#F1F3F5] mt-1.5 tabular-nums">
            {stats.waitingTokensCount}
          </div>
          <div className="text-xs text-[#8B929E] mt-1">
            {stats.p1Count} urgent (P1)
          </div>
        </div>
      </div>    
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-[#F1F3F5]">Active camps</h2>
          <button
            onClick={() => setActiveTab('depletion')}
            className="text-xs text-[#8B929E] hover:text-[#F1F3F5] transition-colors"
          >
            View stock breakdown
          </button>
        </div>

        <div className="overflow-x-auto border border-[#262A30] rounded-lg bg-[#181B1F]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#262A30] text-xs text-[#8B929E] font-normal">
                <th className="py-3 px-4 font-normal">Camp</th>
                <th className="py-3 px-4 font-normal">Headcount</th>
                <th className="py-3 px-4 font-normal">Water runway</th>
                <th className="py-3 px-4 font-normal">Ration runway</th>
                <th className="py-3 px-4 font-normal">Check-in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262A30]">
              {camps.map(camp => {
                const water = calculateDepletion(
                  camp.resources.water.currentStock,
                  camp.population,
                  camp.resources.water.dailyRate
                );
                const food = calculateDepletion(
                  camp.resources.food.currentStock,
                  camp.population,
                  camp.resources.food.dailyRate
                );
                const isSilent = camp.telemetryStatus === 'silent' || camp.telemetryStatus === 'stale';

                return (
                  <tr
                    key={camp.id}
                    onClick={() => openCamp(camp.id)}
                    className="hover:bg-[#1E2228] cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4 font-medium text-[#F1F3F5]">
                      {camp.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#C4C9D2] tabular-nums">
                      {camp.population.toLocaleString()} / {camp.maxCapacity.toLocaleString()}
                    </td>
                    <td className={`py-3.5 px-4 tabular-nums ${water.hoursRemaining <= 12 ? 'text-[#E56B6F] font-medium' : 'text-[#C4C9D2]'}`}>
                      {water.hoursRemaining}h
                    </td>
                    <td className={`py-3.5 px-4 tabular-nums ${food.hoursRemaining <= 12 ? 'text-[#E56B6F] font-medium' : 'text-[#C4C9D2]'}`}>
                      {food.hoursRemaining}h
                    </td>
                    <td className={`py-3.5 px-4 text-xs ${isSilent ? 'text-[#E5A96B]' : 'text-[#8B929E]'}`}>
                      {isSilent ? 'Overdue' : camp.lastContact || 'Current'}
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