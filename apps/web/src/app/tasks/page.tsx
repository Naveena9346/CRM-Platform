'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { Modal } from '../../components/Modal';
import { fetchApi } from '../../lib/api';
import { exportToCsv } from '../../lib/export';
import { CheckSquare, Plus, Download, CheckCircle2 } from 'lucide-react';

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'PENDING',
    priority: 'HIGH',
    dueDate: '2026-09-15',
    assignedToId: '',
  });

  const loadTasks = () => {
    fetchApi('/tasks')
      .then((res: any) => setTasks(res.data || []))
      .catch((err) => console.log('Tasks fetch fallback', err));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi('/tasks', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      setIsModalOpen(false);
      setFormData({ title: '', description: '', status: 'PENDING', priority: 'HIGH', dueDate: '2026-09-15', assignedToId: '' });
      loadTasks();
    } catch (err: any) {
      alert(err.message || 'Failed to create task');
    }
  };

  const handleToggleStatus = async (taskId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    try {
      await fetchApi(`/tasks/${taskId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus }),
      });
      loadTasks();
    } catch (err: any) {
      alert(err.message || 'Failed to update task status');
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Task & Activity Manager" />

        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-crm-600" /> Outstanding Tasks & Reminders
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => exportToCsv('tasks.csv', tasks)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-crm-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-crm-700 transition"
              >
                <Plus className="h-4 w-4" /> Create Task
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Task Title & Description</th>
                  <th className="px-6 py-4">Assigned To</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Due Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {tasks.length > 0 ? (
                  tasks.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4">
                        <p className={`font-bold ${t.status === 'COMPLETED' ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                          {t.title}
                        </p>
                        <p className="text-xs text-slate-400">{t.description || 'No description'}</p>
                      </td>
                      <td className="px-6 py-4 font-semibold">
                        {t.assignedTo ? `${t.assignedTo.firstName} ${t.assignedTo.lastName}` : 'Unassigned'}
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded bg-red-50 px-2 py-0.5 font-bold text-red-600">{t.priority}</span>
                      </td>
                      <td className="px-6 py-4">{new Date(t.dueDate).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                            t.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleToggleStatus(t.id, t.status)}
                          className="flex items-center gap-1 text-xs font-bold text-crm-600 hover:text-crm-800 ml-auto"
                        >
                          <CheckCircle2 className="h-4 w-4" /> {t.status === 'COMPLETED' ? 'Reopen' : 'Mark Complete'}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                      No active tasks found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Add Task Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Follow-Up Task">
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Task Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              placeholder="e.g. Contract Review Call with Acme VP"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Due Date</label>
              <input
                type="date"
                required
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-crm-600 py-2.5 text-xs font-bold text-white hover:bg-crm-700 transition"
          >
            Create Task
          </button>
        </form>
      </Modal>
    </div>
  );
}
