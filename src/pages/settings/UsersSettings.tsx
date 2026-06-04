import React, { useState, useMemo } from 'react';
import {
  Users, UserPlus, Search, Filter, MoreVertical, Mail, Shield,
  CheckCircle, XCircle, Clock, Edit, Trash2, Key, X, ChevronDown
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
  avatar: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'Dr. Sarah Johnson', email: 'sarah.johnson@hyphene.com', role: 'Medical Director', department: 'Clinical Operations', status: 'active', lastLogin: '2 min ago', avatar: 'SJ' },
  { id: '2', name: 'Michael Chen', email: 'm.chen@hyphene.com', role: 'CFO', department: 'Finance', status: 'active', lastLogin: '1 hour ago', avatar: 'MC' },
  { id: '3', name: 'Amanda Rodriguez', email: 'a.rodriguez@hyphene.com', role: 'Nurse Manager', department: 'ICU', status: 'active', lastLogin: 'Yesterday', avatar: 'AR' },
  { id: '4', name: 'James Wilson', email: 'j.wilson@hyphene.com', role: 'Revenue Analyst', department: 'Billing', status: 'active', lastLogin: '3 hours ago', avatar: 'JW' },
  { id: '5', name: 'Patricia Lee', email: 'p.lee@hyphene.com', role: 'Compliance Officer', department: 'Compliance', status: 'active', lastLogin: '5 hours ago', avatar: 'PL' },
  { id: '6', name: 'Robert Martinez', email: 'r.martinez@hyphene.com', role: 'IT Administrator', department: 'IT', status: 'active', lastLogin: 'Today, 9:00 AM', avatar: 'RM' },
  { id: '7', name: 'Linda Thompson', email: 'l.thompson@hyphene.com', role: 'Coder', department: 'HIM', status: 'inactive', lastLogin: '2 weeks ago', avatar: 'LT' },
  { id: '8', name: 'David Harris', email: 'd.harris@hyphene.com', role: 'Analyst', department: 'Analytics', status: 'active', lastLogin: '30 min ago', avatar: 'DH' },
  { id: '9', name: 'Jennifer Clark', email: 'j.clark@hyphene.com', role: 'Nurse Manager', department: 'ED', status: 'pending', lastLogin: 'Never', avatar: 'JC' },
  { id: '10', name: 'Christopher Lewis', email: 'c.lewis@hyphene.com', role: 'CFO', department: 'Finance', status: 'active', lastLogin: 'Today, 11:30 AM', avatar: 'CL' },
  { id: '11', name: 'Mary Walker', email: 'm.walker@hyphene.com', role: 'Coder', department: 'HIM', status: 'active', lastLogin: 'Yesterday', avatar: 'MW' },
  { id: '12', name: 'Kevin Hall', email: 'k.hall@hyphene.com', role: 'Analyst', department: 'Analytics', status: 'inactive', lastLogin: '1 month ago', avatar: 'KH' },
];

const ROLES = ['All Roles', 'Medical Director', 'CFO', 'Nurse Manager', 'Revenue Analyst', 'Compliance Officer', 'IT Administrator', 'Coder', 'Analyst'];
const STATUSES = ['All Status', 'active', 'inactive', 'pending'];

const PERMISSION_MATRIX: { role: string; perms: Record<string, boolean> }[] = [
  { role: 'Medical Director', perms: { dashboard: true, claims: true, nurseops: true, analytics: true, settings: true, finance: false } },
  { role: 'CFO', perms: { dashboard: true, claims: true, nurseops: false, analytics: true, settings: false, finance: true } },
  { role: 'Nurse Manager', perms: { dashboard: true, claims: false, nurseops: true, analytics: true, settings: false, finance: false } },
  { role: 'Revenue Analyst', perms: { dashboard: true, claims: true, nurseops: false, analytics: true, settings: false, finance: true } },
  { role: 'Compliance Officer', perms: { dashboard: true, claims: true, nurseops: true, analytics: true, settings: false, finance: false } },
  { role: 'IT Administrator', perms: { dashboard: true, claims: false, nurseops: false, analytics: false, settings: true, finance: false } },
  { role: 'Coder', perms: { dashboard: true, claims: true, nurseops: false, analytics: false, settings: false, finance: false } },
  { role: 'Analyst', perms: { dashboard: true, claims: true, nurseops: false, analytics: true, settings: false, finance: false } },
];

const MODULE_LABELS: Record<string, string> = {
  dashboard: 'Dashboard', claims: 'ClaimPilot', nurseops: 'NurseOps',
  analytics: 'Analytics', settings: 'Settings', finance: 'Finance',
};

const avatarColors = [
  'bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500',
  'bg-pink-500', 'bg-teal-500', 'bg-yellow-500', 'bg-red-500',
];

const UsersSettings: React.FC = () => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [inviteForm, setInviteForm] = useState({ name: '', email: '', role: 'Analyst', department: '' });

  const filtered = useMemo(() => {
    return mockUsers.filter(u => {
      const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === 'All Roles' || u.role === roleFilter;
      const matchStatus = statusFilter === 'All Status' || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [search, roleFilter, statusFilter]);

  const statusBadge = (status: string) => {
    if (status === 'active') return <span className="badge-success">Active</span>;
    if (status === 'inactive') return <span className="badge-danger">Inactive</span>;
    return <span className="badge-warning">Pending</span>;
  };

  const stats = {
    total: mockUsers.length,
    active: mockUsers.filter(u => u.status === 'active').length,
    inactive: mockUsers.filter(u => u.status === 'inactive').length,
    pending: mockUsers.filter(u => u.status === 'pending').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-gray-400 text-sm mt-1">Manage users, roles, and access permissions</p>
        </div>
        <button onClick={() => setShowInviteModal(true)} className="btn-primary flex items-center gap-2">
          <UserPlus size={16} />
          Invite User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: stats.total, icon: Users, color: 'blue' },
          { label: 'Active', value: stats.active, icon: CheckCircle, color: 'green' },
          { label: 'Inactive', value: stats.inactive, icon: XCircle, color: 'red' },
          { label: 'Pending', value: stats.pending, icon: Clock, color: 'yellow' },
        ].map(s => (
          <div key={s.label} className="glass-card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-${s.color}-500/20 flex items-center justify-center`}>
              <s.icon size={18} className={`text-${s.color}-400`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-gray-400 text-xs">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500/50"
          />
        </div>
        <div className="relative">
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none appearance-none pr-8"
          >
            {ROLES.map(r => <option key={r} value={r} className="bg-gray-900">{r}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none appearance-none pr-8"
          >
            {STATUSES.map(s => <option key={s} value={s} className="bg-gray-900 capitalize">{s}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
        <div className="flex items-center gap-1.5 text-gray-400 text-sm ml-auto">
          <Filter size={13} />
          <span>{filtered.length} of {mockUsers.length}</span>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/8">
              <th className="text-left px-4 py-3 text-gray-400 text-xs font-medium uppercase tracking-wide">User</th>
              <th className="text-left px-4 py-3 text-gray-400 text-xs font-medium uppercase tracking-wide">Role</th>
              <th className="text-left px-4 py-3 text-gray-400 text-xs font-medium uppercase tracking-wide">Department</th>
              <th className="text-left px-4 py-3 text-gray-400 text-xs font-medium uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-gray-400 text-xs font-medium uppercase tracking-wide">Last Login</th>
              <th className="text-right px-4 py-3 text-gray-400 text-xs font-medium uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, idx) => (
              <tr key={user.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold`}>
                      {user.avatar}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{user.name}</p>
                      <p className="text-gray-400 text-xs">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <Shield size={12} className="text-blue-400" />
                    <span className="text-gray-300 text-sm">{user.role}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-300 text-sm">{user.department}</td>
                <td className="px-4 py-3">{statusBadge(user.status)}</td>
                <td className="px-4 py-3 text-gray-400 text-sm">{user.lastLogin}</td>
                <td className="px-4 py-3 text-right">
                  <div className="relative inline-block">
                    <button
                      onClick={() => setActiveMenu(activeMenu === user.id ? null : user.id)}
                      className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-gray-400"
                    >
                      <MoreVertical size={15} />
                    </button>
                    {activeMenu === user.id && (
                      <div className="absolute right-0 top-8 w-44 bg-gray-900 border border-white/10 rounded-xl shadow-xl z-10 overflow-hidden">
                        <button className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5">
                          <Edit size={13} /> Edit User
                        </button>
                        <button className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5">
                          <Key size={13} /> Reset Password
                        </button>
                        <button className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-yellow-400 hover:bg-white/5">
                          <XCircle size={13} /> Deactivate
                        </button>
                        <button className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-red-400 hover:bg-white/5">
                          <Trash2 size={13} /> Remove
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Permission Matrix */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <Shield size={18} className="text-purple-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Role Permission Matrix</h2>
            <p className="text-xs text-gray-400">Module access by role</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/8">
                <th className="text-left py-2 px-3 text-gray-400 font-medium">Role</th>
                {Object.keys(MODULE_LABELS).map(mod => (
                  <th key={mod} className="text-center py-2 px-3 text-gray-400 font-medium">{MODULE_LABELS[mod]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSION_MATRIX.map(row => (
                <tr key={row.role} className="border-b border-white/5 hover:bg-white/2">
                  <td className="py-2.5 px-3 text-white">{row.role}</td>
                  {Object.keys(MODULE_LABELS).map(mod => (
                    <td key={mod} className="py-2.5 px-3 text-center">
                      {row.perms[mod]
                        ? <CheckCircle size={15} className="text-green-400 mx-auto" />
                        : <XCircle size={15} className="text-gray-600 mx-auto" />
                      }
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="glass-card w-full max-w-md p-6 mx-4">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-semibold text-white">Invite New User</h3>
                <p className="text-gray-400 text-xs mt-0.5">Send an invitation email to join HYPHENE</p>
              </div>
              <button onClick={() => setShowInviteModal(false)} className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Full Name</label>
                <input
                  value={inviteForm.name}
                  onChange={e => setInviteForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Dr. Jane Smith"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={inviteForm.email}
                    onChange={e => setInviteForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="jane.smith@hospital.com"
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Role</label>
                <div className="relative">
                  <select
                    value={inviteForm.role}
                    onChange={e => setInviteForm(p => ({ ...p, role: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none appearance-none pr-8"
                  >
                    {ROLES.filter(r => r !== 'All Roles').map(r => (
                      <option key={r} value={r} className="bg-gray-900">{r}</option>
                    ))}
                  </select>
                  <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Department</label>
                <input
                  value={inviteForm.department}
                  onChange={e => setInviteForm(p => ({ ...p, department: e.target.value }))}
                  placeholder="e.g. ICU, Billing, Finance"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowInviteModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/15 text-gray-300 text-sm hover:bg-white/5">
                Cancel
              </button>
              <button
                onClick={() => setShowInviteModal(false)}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <Mail size={14} />
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersSettings;
