import React, { useState } from 'react';
import { Shield, Plus, X, Check, Lock, Unlock, Users, ChevronDown } from 'lucide-react';

interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
  color: string;
  isSystem: boolean;
}

interface Permission {
  id: string;
  module: string;
  feature: string;
  description: string;
}

const ROLES: Role[] = [
  { id: 'admin', name: 'System Administrator', description: 'Full system access, all modules', userCount: 2, color: 'red', isSystem: true },
  { id: 'medical_dir', name: 'Medical Director', description: 'Clinical ops, analytics, limited settings', userCount: 3, color: 'blue', isSystem: true },
  { id: 'cfo', name: 'Chief Financial Officer', description: 'Finance, claims, revenue analytics', userCount: 2, color: 'purple', isSystem: true },
  { id: 'nurse_mgr', name: 'Nurse Manager', description: 'NurseOps full access, analytics read', userCount: 8, color: 'green', isSystem: true },
  { id: 'rev_analyst', name: 'Revenue Analyst', description: 'ClaimPilot, finance, billing analytics', userCount: 5, color: 'orange', isSystem: true },
  { id: 'compliance', name: 'Compliance Officer', description: 'Audit logs, all module read, reports', userCount: 3, color: 'yellow', isSystem: true },
  { id: 'it_admin', name: 'IT Administrator', description: 'System settings, integrations, security', userCount: 4, color: 'teal', isSystem: true },
  { id: 'coder', name: 'Medical Coder', description: 'ClaimPilot coding tools, ICD/CPT access', userCount: 12, color: 'indigo', isSystem: true },
  { id: 'analyst', name: 'Business Analyst', description: 'Analytics, reporting, dashboard read', userCount: 6, color: 'pink', isSystem: true },
  { id: 'read_only', name: 'Read Only', description: 'View-only access across all modules', userCount: 4, color: 'gray', isSystem: true },
];

const PERMISSIONS: Permission[] = [
  { id: 'dash_view', module: 'Dashboard', feature: 'View Dashboard', description: 'Access main dashboard' },
  { id: 'dash_edit', module: 'Dashboard', feature: 'Edit Widgets', description: 'Customize dashboard layout' },
  { id: 'claim_view', module: 'ClaimPilot', feature: 'View Claims', description: 'Read claim records' },
  { id: 'claim_submit', module: 'ClaimPilot', feature: 'Submit Claims', description: 'Create and submit claims' },
  { id: 'claim_appeal', module: 'ClaimPilot', feature: 'Manage Appeals', description: 'Handle denial appeals' },
  { id: 'nurse_view', module: 'NurseOps', feature: 'View Schedules', description: 'Read nursing schedules' },
  { id: 'nurse_edit', module: 'NurseOps', feature: 'Edit Schedules', description: 'Modify nursing schedules' },
  { id: 'nurse_approve', module: 'NurseOps', feature: 'Approve Swaps', description: 'Approve shift swaps' },
  { id: 'analytics_view', module: 'Analytics', feature: 'View Reports', description: 'Access analytics reports' },
  { id: 'analytics_export', module: 'Analytics', feature: 'Export Data', description: 'Export reports to CSV/PDF' },
  { id: 'finance_view', module: 'Finance', feature: 'View Financials', description: 'Read financial data' },
  { id: 'finance_edit', module: 'Finance', feature: 'Edit Budget', description: 'Modify budget allocations' },
  { id: 'settings_view', module: 'Settings', feature: 'View Settings', description: 'Read system settings' },
  { id: 'settings_edit', module: 'Settings', feature: 'Edit Settings', description: 'Modify system settings' },
  { id: 'users_manage', module: 'Settings', feature: 'Manage Users', description: 'Create/edit/delete users' },
  { id: 'audit_view', module: 'Settings', feature: 'View Audit Logs', description: 'Access audit trail' },
];

const DEFAULT_ROLE_PERMS: Record<string, Set<string>> = {
  admin: new Set(PERMISSIONS.map(p => p.id)),
  medical_dir: new Set(['dash_view', 'dash_edit', 'claim_view', 'nurse_view', 'nurse_edit', 'nurse_approve', 'analytics_view', 'analytics_export', 'settings_view']),
  cfo: new Set(['dash_view', 'claim_view', 'claim_submit', 'analytics_view', 'analytics_export', 'finance_view', 'finance_edit']),
  nurse_mgr: new Set(['dash_view', 'nurse_view', 'nurse_edit', 'nurse_approve', 'analytics_view']),
  rev_analyst: new Set(['dash_view', 'claim_view', 'claim_submit', 'claim_appeal', 'analytics_view', 'analytics_export', 'finance_view']),
  compliance: new Set(['dash_view', 'claim_view', 'nurse_view', 'analytics_view', 'analytics_export', 'settings_view', 'audit_view']),
  it_admin: new Set(['dash_view', 'settings_view', 'settings_edit', 'users_manage', 'audit_view']),
  coder: new Set(['dash_view', 'claim_view', 'claim_submit']),
  analyst: new Set(['dash_view', 'analytics_view', 'analytics_export']),
  read_only: new Set(['dash_view', 'claim_view', 'nurse_view', 'analytics_view', 'finance_view']),
};

const colorMap: Record<string, string> = {
  red: 'bg-red-500/20 text-red-400 border-red-500/30',
  blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  green: 'bg-green-500/20 text-green-400 border-green-500/30',
  orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  yellow: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  teal: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  indigo: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
  pink: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  gray: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

const RolesSettings: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string>('admin');
  const [rolePerms, setRolePerms] = useState(DEFAULT_ROLE_PERMS);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRole, setNewRole] = useState({ name: '', description: '' });
  const [saved, setSaved] = useState(false);

  const togglePerm = (roleId: string, permId: string) => {
    setRolePerms(prev => {
      const updated = new Set(prev[roleId] || []);
      if (updated.has(permId)) updated.delete(permId);
      else updated.add(permId);
      return { ...prev, [roleId]: updated };
    });
  };

  const modules = [...new Set(PERMISSIONS.map(p => p.module))];

  const selectedRoleData = ROLES.find(r => r.id === selectedRole);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Roles & Permissions</h1>
          <p className="text-gray-400 text-sm mt-1">Configure access control for each role across all modules</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 text-gray-300 text-sm hover:bg-white/5">
            <Plus size={15} />
            Create Role
          </button>
          <button onClick={handleSave} className="btn-primary flex items-center gap-2">
            {saved ? <Check size={15} className="text-green-400" /> : <Shield size={15} />}
            {saved ? 'Saved!' : 'Save Permissions'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Role List */}
        <div className="xl:col-span-1">
          <div className="glass-card p-4">
            <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-3">Roles ({ROLES.length})</p>
            <div className="space-y-1">
              {ROLES.map(role => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all ${selectedRole === role.id ? 'bg-blue-500/20 border border-blue-500/30' : 'hover:bg-white/5 border border-transparent'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm font-medium">{role.name}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${colorMap[role.color]}`}>
                      {role.userCount}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">{role.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Permissions Panel */}
        <div className="xl:col-span-3">
          {selectedRoleData && (
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${colorMap[selectedRoleData.color]}`}>
                  <Shield size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">{selectedRoleData.name}</h2>
                  <p className="text-gray-400 text-xs">{selectedRoleData.description}</p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <Users size={13} className="text-gray-400" />
                  <span className="text-gray-400 text-sm">{selectedRoleData.userCount} users</span>
                  {selectedRoleData.isSystem && (
                    <span className="badge-info ml-2">System Role</span>
                  )}
                </div>
              </div>

              <div className="space-y-5">
                {modules.map(mod => (
                  <div key={mod}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-px flex-1 bg-white/8" />
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{mod}</span>
                      <div className="h-px flex-1 bg-white/8" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {PERMISSIONS.filter(p => p.module === mod).map(perm => {
                        const enabled = rolePerms[selectedRole]?.has(perm.id) ?? false;
                        return (
                          <div
                            key={perm.id}
                            onClick={() => selectedRoleData.id !== 'admin' && togglePerm(selectedRole, perm.id)}
                            className={`flex items-center justify-between p-3 rounded-xl border transition-all ${enabled ? 'bg-blue-500/10 border-blue-500/25' : 'bg-white/3 border-white/8'} ${selectedRoleData.id !== 'admin' ? 'cursor-pointer hover:bg-white/8' : 'cursor-not-allowed'}`}
                          >
                            <div className="flex items-center gap-2">
                              {enabled
                                ? <Unlock size={13} className="text-blue-400" />
                                : <Lock size={13} className="text-gray-500" />
                              }
                              <div>
                                <p className={`text-sm font-medium ${enabled ? 'text-white' : 'text-gray-400'}`}>{perm.feature}</p>
                                <p className="text-xs text-gray-500">{perm.description}</p>
                              </div>
                            </div>
                            <div className={`w-9 h-5 rounded-full transition-colors ${enabled ? 'bg-blue-500' : 'bg-white/10'} relative`}>
                              <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${enabled ? 'translate-x-4' : ''}`} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {selectedRoleData.id === 'admin' && (
                <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center gap-2">
                  <Lock size={14} className="text-yellow-400" />
                  <p className="text-yellow-300 text-xs">System Administrator permissions cannot be modified.</p>
                </div>
              )}
            </div>
          )}

          {/* Full Permission Matrix */}
          <div className="glass-card p-6 mt-6">
            <h3 className="text-base font-semibold text-white mb-4">Full Permission Matrix</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/8">
                    <th className="text-left py-2 px-2 text-gray-400 font-medium min-w-32">Feature</th>
                    {ROLES.slice(0, 7).map(r => (
                      <th key={r.id} className="text-center py-2 px-1 text-gray-400 font-medium min-w-16">
                        <div className="leading-tight">{r.name.split(' ')[0]}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PERMISSIONS.map(perm => (
                    <tr key={perm.id} className="border-b border-white/4 hover:bg-white/2">
                      <td className="py-2 px-2 text-gray-300">{perm.feature}</td>
                      {ROLES.slice(0, 7).map(r => (
                        <td key={r.id} className="py-2 px-1 text-center">
                          {DEFAULT_ROLE_PERMS[r.id]?.has(perm.id)
                            ? <Check size={12} className="text-green-400 mx-auto" />
                            : <X size={12} className="text-gray-700 mx-auto" />
                          }
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Create Role Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="glass-card w-full max-w-md p-6 mx-4">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-white">Create Custom Role</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Role Name</label>
                <input
                  value={newRole.name}
                  onChange={e => setNewRole(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Department Head"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Description</label>
                <input
                  value={newRole.description}
                  onChange={e => setNewRole(p => ({ ...p, description: e.target.value }))}
                  placeholder="Brief description of role scope"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Base On Existing Role</label>
                <div className="relative">
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none appearance-none pr-8">
                    <option className="bg-gray-900">Start from scratch</option>
                    {ROLES.map(r => <option key={r.id} className="bg-gray-900">{r.name}</option>)}
                  </select>
                  <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowCreateModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/15 text-gray-300 text-sm hover:bg-white/5">
                Cancel
              </button>
              <button onClick={() => setShowCreateModal(false)} className="flex-1 btn-primary flex items-center justify-center gap-2">
                <Plus size={14} />
                Create Role
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RolesSettings;
