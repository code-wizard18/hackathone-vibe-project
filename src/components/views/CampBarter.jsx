import React, { useState } from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function CampBarter() {
  const {
    camps,
    transfers,
    requestBarterTransfer,
    approveBarterTransfer,
    dispatchBarterTransfer,
    receiveBarterTransfer
  } = useDisaster();

  const [fromCampId, setFromCampId] = useState(camps[0]?.id || 'camp-alpha');
  const [toCampId, setToCampId] = useState(camps[1]?.id || 'camp-beta');
  const [resourceKey, setResourceKey] = useState('water');
  const [quantity, setQuantity] = useState('500');

  const donorCamp = camps.find(c => c.id === fromCampId);
  const donorRes = donorCamp?.resources?.[resourceKey];
  const maxSafe = donorRes ? Math.max(0, donorRes.currentStock - donorRes.safetyStock) : 0;

  const getCampName = (id) => camps.find(c => c.id === id)?.name || id;

  const handleSubmit = (e) => {
    e.preventDefault();
    requestBarterTransfer({
      fromCampId,
      toCampId,
      resourceKey,
      quantity: Number(quantity)
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F1F3F5]">
          Stock transfers
        </h1>
        <p className="text-sm text-[#8B929E] mt-1">
          Move surplus stock between camps without dropping below safety floors.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-5 border border-[#262A30] rounded-lg bg-[#181B1F] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs text-[#8B929E] mb-1.5">From camp</label>
          <select
            value={fromCampId}
            onChange={e => setFromCampId(e.target.value)}
            className="w-full px-3 py-2 rounded-md text-xs bg-[#111315] border border-[#262A30] text-[#F1F3F5]"
          >
            {camps.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8B929E] mb-1.5">To camp</label>
          <select
            value={toCampId}
            onChange={e => setToCampId(e.target.value)}
            className="w-full px-3 py-2 rounded-md text-xs bg-[#111315] border border-[#262A30] text-[#F1F3F5]"
          >
            {camps.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8B929E] mb-1.5">Item</label>
          <select
            value={resourceKey}
            onChange={e => setResourceKey(e.target.value)}
            className="w-full px-3 py-2 rounded-md text-xs bg-[#111315] border border-[#262A30] text-[#F1F3F5]"
          >
            {Object.keys(donorCamp?.resources || { water: {}, food: {}, medicine: {} }).map(key => (
              <option key={key} value={key}>{key}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#8B929E] mb-1.5">
            Qty (max {maxSafe.toLocaleString()})
          </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            className="w-full px-3 py-2 rounded-md text-xs bg-[#111315] border border-[#262A30] text-[#F1F3F5] tabular-nums"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-md text-xs font-medium bg-[#F1F3F5] text-[#111315] hover:bg-[#DCE0E5] transition-colors"
        >
          Queue transfer
        </button>
      </form>
      <div>
        <h2 className="text-sm font-medium text-[#F1F3F5] mb-3">Transfer log</h2>

        <div className="overflow-x-auto border border-[#262A30] rounded-lg bg-[#181B1F]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#262A30] text-xs text-[#8B929E]">
                <th className="py-3 px-4 font-normal">ID</th>
                <th className="py-3 px-4 font-normal">Route</th>
                <th className="py-3 px-4 font-normal">Item</th>
                <th className="py-3 px-4 font-normal">Status</th>
                <th className="py-3 px-4 font-normal text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262A30]">
              {transfers.map(item => (
                <tr key={item.id}>
                  <td className="py-3.5 px-4 text-xs text-[#8B929E] tabular-nums">
                    {item.id}
                  </td>
                  <td className="py-3.5 px-4 text-[#F1F3F5]">
                    {getCampName(item.fromCampId)} → {getCampName(item.toCampId)}
                  </td>
                  <td className="py-3.5 px-4 text-[#C4C9D2] tabular-nums capitalize">
                    {Number(item.quantity).toLocaleString()} {item.unit} {item.resourceKey}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#8B929E] capitalize">
                    {item.status}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {item.status === 'requested' && (
                      <button
                        onClick={() => approveBarterTransfer(item.id)}
                        className="px-2.5 py-1 rounded text-xs bg-[#22262C] text-[#F1F3F5] hover:bg-[#2C313A]"
                      >
                        Approve
                      </button>
                    )}
                    {item.status === 'approved' && (
                      <button
                        onClick={() => dispatchBarterTransfer(item.id)}
                        className="px-2.5 py-1 rounded text-xs bg-[#F1F3F5] text-[#111315] hover:bg-[#DCE0E5]"
                      >
                        Dispatch
                      </button>
                    )}
                    {item.status === 'dispatched' && (
                      <button
                        onClick={() => receiveBarterTransfer(item.id)}
                        className="px-2.5 py-1 rounded text-xs bg-[#22262C] text-[#F1F3F5] hover:bg-[#2C313A]"
                      >
                        Mark received
                      </button>
                    )}
                    {item.status === 'received' && (
                      <span className="text-xs text-[#8B929E]">Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}