import React, { useState } from 'react';
import { useDisaster } from '../../context/DisasterContext';

export default function VolunteerMatching() {
  const { volunteers, tasks, assignVolunteerToTask, removeVolunteerFromTask } = useDisaster();
  const [selectedTaskId, setSelectedTaskId] = useState(tasks[0]?.id || '');

  const activeTaskId = selectedTaskId || tasks[0]?.id || '';
  const activeTask = tasks.find(t => t.id === activeTaskId) || tasks[0];

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[#232A35]">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7D899B]">
          Field staffing
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F3F5F8] mt-1">
          Volunteers
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-xl bg-[#151A22] border border-[#232A35] overflow-hidden self-start">
          <div className="px-5 py-3.5 border-b border-[#232A35] flex items-center justify-between">
            <h2 className="text-sm font-medium text-[#F3F5F8]">Open tasks</h2>
            <span className="text-xs text-[#7D899B] tabular-nums">{tasks.length}</span>
          </div>
          <div className="divide-y divide-[#232A35]">
            {tasks.map(task => {
              const isSelected = activeTask?.id === task.id;
              return (
                <button
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`w-full text-left px-5 py-4 transition-colors ${
                    isSelected ? 'bg-[#1C232E]' : 'hover:bg-[#1B222C]'
                  }`}
                >
                  <div className="text-sm font-medium text-[#F3F5F8]">
                    {task.title || task.name || task.id}
                  </div>
                  <div className="text-xs text-[#7D899B] mt-1 tabular-nums">
                    {(task.volunteersAssigned || []).length} / {task.volunteersNeeded || 1} assigned · {task.status}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl bg-[#151A22] border border-[#232A35] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#232A35] flex items-center justify-between">
            <h2 className="text-sm font-medium text-[#F3F5F8]">
              Roster{activeTask ? ` · ${activeTask.title || activeTask.name || activeTask.id}` : ''}
            </h2>
            <span className="text-xs text-[#7D899B] tabular-nums">
              {volunteers.filter(v => v.status === 'available').length} available
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#232A35] text-xs text-[#7D899B]">
                  <th className="py-3 px-4 font-normal">Name</th>
                  <th className="py-3 px-4 font-normal">Skill</th>
                  <th className="py-3 px-4 font-normal">Status</th>
                  <th className="py-3 px-4 font-normal text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#232A35]">
                {volunteers.map(vol => {
                  const assignedHere = Boolean(activeTask?.volunteersAssigned?.includes(vol.id));
                  return (
                    <tr key={vol.id} className="hover:bg-[#1B222C] transition-colors">
                      <td className="py-3.5 px-4 font-medium text-[#F3F5F8]">
                        {vol.name}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#C4C9D2]">
                        {Array.isArray(vol.skills) ? vol.skills.join(', ') : vol.skill || vol.role || 'General relief'}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-xs capitalize ${
                          vol.status === 'available' ? 'text-[#34D399]' : 'text-[#8A95A5]'
                        }`}
                      >
                        {vol.status}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {activeTask && assignedHere ? (
                          <button
                            onClick={() => removeVolunteerFromTask(activeTask.id, vol.id)}
                            className="px-2.5 py-1 rounded-md text-xs bg-[#1C232E] border border-[#28313E] text-[#D7DDE6] hover:bg-[#242D3B]"
                          >
                            Release
                          </button>
                        ) : (
                          <button
                            disabled={!activeTask}
                            onClick={() => activeTask && assignVolunteerToTask(activeTask.id, vol.id)}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#3B82F6] text-white hover:bg-[#2563EB] disabled:opacity-40"
                          >
                            Assign
                          </button>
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
    </div>
  );
}