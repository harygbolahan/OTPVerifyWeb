import { useState, useEffect } from "react";
import {
  Users,
  Shield,
  Settings,
  CheckCircle2,
  XCircle,
  Search,
  Loader2,
  Edit2,
  Check,
  X,
  AlertCircle
} from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";

export default function AdminAssists() {
  const { fetchAdminAssists, updateAdminPermissions, loading } = useAdmin();
  const toast = useToast();
  
  const [data, setData] = useState({ available_routes: [], roles: { assist: [], admin: [] } });
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingData, setEditingData] = useState({
    role: "assist",
    status: "active",
    permissions: []
  });

  const loadData = async () => {
    const result = await fetchAdminAssists();
    if (result.success) {
      setData(result.data);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEditClick = (user, role) => {
    setSelectedUser(user);
    setEditingData({
      role: role,
      status: user.status || "active",
      permissions: user.permissions || []
    });
    setIsModalOpen(true);
  };

  const handlePermissionToggle = (permission) => {
    setEditingData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const handleSave = async () => {
    if (!selectedUser) return;
    
    const result = await updateAdminPermissions(selectedUser.id, editingData);
    if (result.success) {
      toast.success("Permissions updated successfully");
      setIsModalOpen(false);
      loadData(); // Reload list
    }
  };

  const allAdmins = [...data.roles.admin.map(u => ({ ...u, role: 'admin' })), ...data.roles.assist.map(u => ({ ...u, role: 'assist' }))];
  
  const filteredAdmins = allAdmins.filter(u => 
    u.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white flex items-start sm:items-center gap-2">
            <Shield className="w-5 h-5 sm:w-8 sm:h-8 text-primary-purple shrink-0 mt-0.5 sm:mt-0" />
            <span>Admin Role Assistance</span>
          </h1>
          <p className="text-xs sm:text-base text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">Manage administrator roles and granular permissions</p>
        </div>

        <div className="relative w-80 md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search admins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-purple/20 outline-none transition-all"
          />
        </div>
      </div>

      {/* Admins List */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm">
        {loading && filteredAdmins.length === 0 ? (
          <div className="p-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary-purple mx-auto mb-2" />
            <p className="text-gray-500">Loading administrators...</p>
          </div>
        ) : filteredAdmins.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No administrators found matching your search.
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-700/50">
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Administrator</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Permissions</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {filteredAdmins.map((admin) => (
                    <tr key={admin.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary-purple/10 flex items-center justify-center text-primary-purple font-bold">
                            {admin.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white">{admin.name}</p>
                            <p className="text-xs text-gray-500">{admin.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                          admin.role === 'admin' 
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' 
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        }`}>
                          {admin.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {admin.role === 'admin' ? (
                            <span className="text-xs text-gray-400 italic">Full Access</span>
                          ) : admin.permissions?.length > 0 ? (
                            admin.permissions.slice(0, 3).map(p => (
                              <span key={p} className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-[10px] font-medium text-gray-600 dark:text-gray-300">
                                {p.split('/')[1]}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-red-400">No Permissions</span>
                          )}
                          {admin.permissions?.length > 3 && (
                            <span className="text-[10px] text-gray-400">+{admin.permissions.length - 3} more</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                          admin.status !== 'blocked' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {admin.status || 'active'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleEditClick(admin, admin.role)}
                          className="p-2 text-gray-400 hover:text-primary-purple hover:bg-primary-purple/10 rounded-lg transition-all"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-gray-100 dark:divide-gray-700">
              {filteredAdmins.map((admin) => (
                <div key={admin.id} className="p-3 sm:p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <div className="flex items-start justify-between mb-4 gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-10 h-10 rounded-full bg-primary-purple/10 flex items-center justify-center text-primary-purple font-bold shrink-0 mt-0.5">
                        {admin.name?.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 wrap-break-word">
                        <p className="font-bold text-gray-900 dark:text-white leading-tight">{admin.name}</p>
                        <p className="text-xs text-gray-500 mt-1 break-all">{admin.email}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleEditClick(admin, admin.role)}
                      className="px-3 py-1.5 text-xs font-bold text-primary-purple bg-primary-purple/10 hover:bg-primary-purple/20 rounded-lg transition-all shrink-0"
                    >
                      Edit
                    </button>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                      admin.role === 'admin' 
                        ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' 
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {admin.role}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                      admin.status !== 'blocked' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {admin.status || 'active'}
                    </span>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Permissions</p>
                    <div className="flex flex-wrap gap-1">
                      {admin.role === 'admin' ? (
                        <span className="text-xs text-gray-400 italic">Full Access</span>
                      ) : admin.permissions?.length > 0 ? (
                        admin.permissions.slice(0, 5).map(p => (
                          <span key={p} className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-[10px] font-medium text-gray-600 dark:text-gray-300">
                            {p.split('/')[1]}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-red-400">No Permissions</span>
                      )}
                      {admin.permissions?.length > 5 && (
                        <span className="text-[10px] text-gray-400">+{admin.permissions.length - 5} more</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-gray-50 dark:bg-gray-900/50">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0 pr-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary-purple/10 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary-purple" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 dark:text-white truncate">Edit Permissions</h3>
                  <p className="text-[10px] sm:text-xs text-gray-500 truncate">{selectedUser?.name} ({selectedUser?.email})</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors shrink-0">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              {/* Role & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Role</label>
                  <select
                    value={editingData.role}
                    onChange={(e) => setEditingData(prev => ({ ...prev, role: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-primary-purple/20 transition-all font-medium"
                  >
                    <option value="admin">Full Admin</option>
                    <option value="assist">Assistant Admin</option>
                   
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Status</label>
                  <select
                    value={editingData.status}
                    onChange={(e) => setEditingData(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-primary-purple/20 transition-all font-medium"
                  >
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </div>
              </div>

              {/* Permissions Grid */}
              {editingData.role === 'assist' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Route Permissions</label>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setEditingData(prev => ({ ...prev, permissions: data.available_routes }))}
                        className="text-[10px] font-bold text-primary-purple hover:underline"
                      >
                        Select All
                      </button>
                      <button 
                        onClick={() => setEditingData(prev => ({ ...prev, permissions: [] }))}
                        className="text-[10px] font-bold text-red-500 hover:underline"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {data.available_routes.map((route) => {
                      const isActive = editingData.permissions.includes(route);
                      return (
                        <button
                          key={route}
                          onClick={() => handlePermissionToggle(route)}
                          className={`flex items-center justify-between p-3 rounded-xl border transition-all text-left group ${
                            isActive
                              ? "bg-primary-purple/5 border-primary-purple text-primary-purple ring-1 ring-primary-purple"
                              : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-purple/50"
                          }`}
                        >
                          <span className="text-sm font-semibold capitalize">{route.split('/')[1].replace('-', ' ')}</span>
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                            isActive ? "bg-primary-purple border-primary-purple" : "bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 group-hover:border-primary-purple/50"
                          }`}>
                            {isActive && <Check className="w-3 h-3 text-white stroke-[3px]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {editingData.role === 'admin' && (
                <div className="p-4 bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/20 rounded-2xl flex gap-3">
                  <AlertCircle className="w-5 h-5 text-purple-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-purple-900 dark:text-purple-200">Full Access Role</p>
                    <p className="text-xs text-purple-700/70 dark:text-purple-300/70">Administrators with full access automatically have permissions for all routes. Permissions selection is disabled.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-6 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="flex-2 px-6 py-2.5 bg-primary-purple text-white rounded-xl font-bold hover:bg-[#7030E0] shadow-lg shadow-primary-purple/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Permissions"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
