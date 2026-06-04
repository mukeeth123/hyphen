import React, { useState } from 'react';
import {
  ShieldAlert, Search, Filter, Calendar, RefreshCw, Eye,
  User, Database, ShieldCheck, Download
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { toast } from 'sonner';

const MOCK_AUDIT_LOGS = [
  { id: 'AUD-901', timestamp: '2025-06-04T10:10:00Z', user: 'Brian Nakamura', role: 'Claims Analyst', action: 'Claim CO-16 Appeal Drafted', ip: '192.168.10.145', status: 'Success' },
  { id: 'AUD-902', timestamp: '2025-06-04T09:30:00Z', user: 'Angela Russo', role: 'Billing Manager', action: 'EHR Connection Configured (Athena)', ip: '192.168.10.102', status: 'Success' },
  { id: 'AUD-903', timestamp: '2025-06-04T08:47:00Z', user: 'Michael Torres', role: 'Revenue Director', action: 'Revenue Report Exported (Excel)', ip: '192.168.10.121', status: 'Success' },
  { id: 'AUD-904', timestamp: '2025-06-04T08:02:00Z', user: 'James Whitfield', role: 'CEO', action: 'MFA Login Verified', ip: '192.168.1.50', status: 'Success' },
  { id: 'AUD-905', timestamp: '2025-06-04T07:22:00Z', user: 'Patricia Chen', role: 'CNO', action: 'Auto-Scheduling Grid Published', ip: '192.168.20.108', status: 'Success' },
  { id: 'AUD-906', timestamp: '2025-06-04T07:05:00Z', user: 'Patricia Chen', role: 'CNO', action: 'MFA Login Verified', ip: '192.168.20.108', status: 'Success' },
  { id: 'AUD-907', timestamp: '2025-06-03T18:14:00Z', user: 'Unknown IP', role: 'Guest', action: 'Failed Login Attempt (james@hyphene.health)', ip: '198.51.100.12', status: 'Blocked' }
];

const AuditLogs: React.FC = () => {
  const [logs, setLogs] = useState(MOCK_AUDIT_LOGS);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success('Audit logs refreshed.');
    }, 800);
  };

  const handleExport = () => {
    toast.success('Exporting audit logs as CSV...');
  };

  const filteredLogs = logs.filter(log => {
    const matchSearch = log.user.toLowerCase().includes(search.toLowerCase()) ||
                        log.action.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || log.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Audit Logs"
        subtitle="Security logs, session history, and transaction compliance auditing"
        module="executive"
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 transition-colors"
            >
              <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
            </button>
            <button
              onClick={handleExport}
              className="btn-primary py-1.5 px-3 text-xs flex items-center gap-1.5"
            >
              <Download size={13} />
              Export Audit Trail
            </button>
          </div>
        }
      />

      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <ShieldAlert size={18} className="text-blue-400" />
            <h3 className="text-md font-semibold text-white">System Events</h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-48">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search logs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-white outline-none focus:border-blue-500/50"
              />
            </div>

            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg pl-3 pr-8 py-1.5 text-xs text-white outline-none focus:border-blue-500/50 appearance-none"
              >
                <option value="All" className="bg-gray-900">All Events</option>
                <option value="Success" className="bg-gray-900">Success</option>
                <option value="Blocked" className="bg-gray-900">Blocked</option>
              </select>
              <Filter size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 font-medium">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">User</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">System Action</th>
                <th className="py-2.5 px-3">IP Address</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-white/5 hover:bg-white/2 transition-all">
                  <td className="py-3 px-3 text-gray-400 text-xs font-mono">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-white font-medium flex items-center gap-2">
                    <User size={13} className="text-gray-400" />
                    {log.user}
                  </td>
                  <td className="py-3 px-3 text-gray-400">{log.role}</td>
                  <td className="py-3 px-3 text-white">{log.action}</td>
                  <td className="py-3 px-3 text-gray-400 font-mono text-xs">{log.ip}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`badge text-[10px] px-2 py-0.5 ${
                        log.status === 'Success' ? 'badge-success' : 'badge-danger'
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-500">
                    No matching audit events found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;
