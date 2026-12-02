import React, { useState, useMemo } from 'react';
import { Bot, X, Zap, FileText, Sliders, CheckCircle2, Copy, Check, ArrowRight } from 'lucide-react';
import { useDisaster } from '../context/DisasterContext';

export default function AICopilotDrawer() {
  const {
    camps,
    stats,
    calculateDepletion,
    getCampDistance,
    requestBarterTransfer,
    triggerCampVerification,
    addToast
  } = useDisaster();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('tactical');
  const [simCampId, setSimCampId] = useState(camps[0]?.id || 'camp-beta');
  const [extraPop, setExtraPop] = useState(250);
  const [copied, setCopied] = useState(false);

  const aiActions = useMemo(() => {
    const list = [];
    camps.forEach(recipient => {
      ['water', 'food', 'medicine'].forEach(resKey => {
        const res = recipient.resources?.[resKey];
        if (!res) return;
        const dep = calculateDepletion(res.currentStock, recipient.population, res.dailyRate);
        if (dep.hoursRemaining <= 20) {
          const donors = camps
            .filter(d => d.id !== recipient.id && d.resources?.[resKey])
            .map(d => ({
              camp: d,
              surplus: d.resources[resKey].currentStock - d.resources[resKey].safetyStock,
              dist: getCampDistance(d.id, recipient.id),
              unit: d.resources[resKey].unit
            }))
            .filter(d => d.surplus > 50)
            .sort((a, b) => a.dist - b.dist);

          if (donors.length > 0) {
            const best = donors[0];
            const qty = Math.min(best.surplus, Math.max(50, Math.round(dep.hourlyConsumption * 24)));
            list.push({
              id: `AI-${recipient.id}-${resKey}`,
              severity: dep.hoursRemaining <= 8 ? 'CRITICAL' : 'HIGH',
              type: 'BARTER',
              title: `${recipient.name}: ${resKey.toUpperCase()} (${dep.hoursRemaining}h left)`,
              desc: `Transfer ${qty} ${best.unit} from ${best.camp.name} (${best.dist} km).`,
              btnText: `Queue ${qty} ${best.unit}`,
              payload: { fromCampId: best.camp.id, toCampId: recipient.id, resourceKey: resKey, quantity: qty }
            });
          }
        }
      });

      if (recipient.telemetryStatus === 'silent' || recipient.lastContactMinutesAgo > 240) {
        list.push({
          id: `AI-SILENT-${recipient.id}`,
          severity: 'CRITICAL',
          type: 'SILENT',
          title: `Comms Blackout: ${recipient.name}`,
          desc: `No telemetry ping for 4+ hrs. Deploy UAV Drone Recon.`,
          btnText: 'Deploy Recon Drone',
          payload: { campId: recipient.id }
        });
      }
    });
    return list;
  }, [camps, calculateDepletion, getCampDistance]);
  const handleRunAction = (item) => {
    if (item.type === 'BARTER') {
      requestBarterTransfer({ ...item.payload, urgency: item.severity, notes: 'AI Commander Auto-Match' });
    } else {
      triggerCampVerification(item.payload.campId, 'Autonomous UAV Thermal Recon');
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#D99055] to-[#E56B4E] text-[#0B0A09] font-extrabold text-sm shadow-lg hover:scale-105 transition-all"
      >
        <Bot className="w-5 h-5" />
        <span>AI Commander</span>
        {aiActions.length > 0 && (
          <span className="px-2 py-0.5 text-xs rounded-full bg-[#0B0A09] text-[#F5F0E8] font-mono">
            {aiActions.length}
          </span>
        )}
      </button>
    );
  }

  const simCamp = camps.find(c => c.id === simCampId) || camps[0];
  const simPop = (simCamp?.population || 0) + Number(extraPop);
  const simWater = simCamp ? calculateDepletion(simCamp.resources.water.currentStock, simPop, simCamp.resources.water.dailyRate) : null;
  const simFood = simCamp ? calculateDepletion(simCamp.resources.food.currentStock, simPop, simCamp.resources.food.dailyRate) : null;

  const sitrep = `DISPLACE-OS SITREP (${new Date().toLocaleTimeString()})
• Displaced Population: ${stats.totalPopulation} (${stats.capacityPercentage}% Capacity)
• Critical Camps: ${stats.criticalCampsCount} | Silent Camps: ${stats.silentCampsCount}
• Active Transfers: ${stats.activeTransfersCount} | Waiting Triage: ${stats.waitingTokensCount} (P1: ${stats.p1Count})
${camps.map(c => `- ${c.name}: Water ${calculateDepletion(c.resources.water.currentStock, c.population, c.resources.water.dailyRate).hoursRemaining}h, Food ${calculateDepletion(c.resources.food.currentStock, c.population, c.resources.food.dailyRate).hoursRemaining}h`).join('\n')}`;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#14110F] border-l border-[#393027] h-full flex flex-col shadow-2xl">
        <div className="p-4 border-b border-[#393027] flex items-center justify-between bg-[#1A1512]">
          <div className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-[#D99055]" />
            <div>
              <h2 className="font-extrabold text-[#F5F0E8]">AI Tactical Commander</h2>
              <p className="text-[11px] text-[#A89F91] font-mono">Autonomous Relief Engine</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="p-1.5 text-[#A89F91] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 border-b border-[#393027] bg-[#0B0A09] p-1.5 gap-1">
          {[
            { id: 'tactical', label: `Orders (${aiActions.length})`, Icon: Zap },
            { id: 'simulator', label: 'Surge Sim', Icon: Sliders },
            { id: 'sitrep', label: 'SITREP', Icon: FileText }
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 ${
                tab === id ? 'bg-[#D99055] text-[#0B0A09]' : 'text-[#A89F91] hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {tab === 'tactical' && (
            aiActions.length === 0 ? (
              <div className="p-6 text-center rounded-xl border border-[#393027] bg-[#1A1512]">
                <CheckCircle2 className="w-8 h-8 text-[#35C98A] mx-auto mb-2" />
                <p className="font-bold text-sm">All Sectors Stabilized</p>
              </div>
            ) : (
              aiActions.map(item => (
                <div key={item.id} className="p-3.5 rounded-xl bg-[#1A1512] border border-[#393027] space-y-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400">
                    {item.severity}
                  </span>
                  <h4 className="font-bold text-sm text-[#F5F0E8]">{item.title}</h4>
                  <p className="text-xs text-[#A89F91]">{item.desc}</p>
                  <button
                    onClick={() => handleRunAction(item)}
                    className="w-full py-2 rounded-lg bg-[#D99055] text-[#0B0A09] font-extrabold text-xs flex items-center justify-center gap-1"
                  >
                    <span>{item.btnText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )
          )}

          {tab === 'simulator' && simCamp && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#1A1512] border border-[#393027] space-y-3">
                <select
                  value={simCampId}
                  onChange={e => setSimCampId(e.target.value)}
                  className="w-full bg-[#0B0A09] border border-[#393027] rounded-lg px-3 py-2 text-xs text-[#F5F0E8]"
                >
                  {camps.map(c => (
                    <option key={c.id} value={c.id}>{c.name} (Pop: {c.population})</option>
                  ))}
                </select>
                <div className="flex justify-between text-xs font-mono">
                  <span>Surge Influx:</span>
                  <span className="text-[#D99055] font-bold">+{extraPop} People</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="50"
                  value={extraPop}
                  onChange={e => setExtraPop(Number(e.target.value))}
                  className="w-full accent-[#D99055]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#1A1512] border border-[#393027]">
                  <div className="text-xs text-[#A89F91]">Water Survival</div>
                  <div className={`text-lg font-extrabold font-mono ${simWater.hoursRemaining <= 12 ? 'text-red-400' : 'text-[#35C98A]'}`}>
                    {simWater.hoursRemaining} hrs
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#1A1512] border border-[#393027]">
                  <div className="text-xs text-[#A89F91]">Food Survival</div>
                  <div className={`text-lg font-extrabold font-mono ${simFood.hoursRemaining <= 12 ? 'text-red-400' : 'text-[#35C98A]'}`}>
                    {simFood.hoursRemaining} hrs
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'sitrep' && (
            <div className="space-y-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(sitrep);
                  setCopied(true);
                  addToast('SITREP Copied', 'Briefing copied to clipboard.', 'success');
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#D99055] text-[#0B0A09] font-bold text-xs flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy Report'}
              </button>
              <pre className="p-3 rounded-xl bg-[#0B0A09] border border-[#393027] text-[11px] font-mono text-[#F5F0E8] whitespace-pre-wrap">
                {sitrep}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
