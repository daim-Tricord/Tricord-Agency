import React, { useState, useEffect } from 'react';
import { 
  UserDoc, 
  fetchFirestoreUsers, 
  createCustomUserByAdmin, 
  updateTeamMemberDetailsAndAuth, 
  deleteFirestoreUserDoc 
} from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import ImageInputWidget from './ImageInputWidget';
import { 
  Users, 
  UserPlus, 
  ShieldCheck, 
  Mail, 
  User, 
  Key, 
  Trash2, 
  Sparkles, 
  Check, 
  RefreshCw, 
  Loader2,
  AlertTriangle,
  Award,
  Edit3,
  X
} from 'lucide-react';

export type TeamRole = 'Admin' | 'Content Editor' | 'Blog Contributor' | 'SEO Specialist';

export default function TeamMembersTab() {
  const { user: currentUser } = useAuth();
  const [usersList, setUsersList] = useState<UserDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingUid, setDeletingUid] = useState<string | null>(null);
  const [confirmDeleteUser, setConfirmDeleteUser] = useState<UserDoc | null>(null);

  // Edit Modal State
  const [editingUser, setEditingUser] = useState<UserDoc | null>(null);
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editRole, setEditRole] = useState('Admin');
  const [editTitle, setEditTitle] = useState('');
  const [editPhotoURL, setEditPhotoURL] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editNewPassword, setEditNewPassword] = useState('');
  const [updatingMember, setUpdatingMember] = useState(false);

  // Create Form State
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<TeamRole>('Admin');

  // Status Feedback
  const [statusMsg, setStatusMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await fetchFirestoreUsers();
      setUsersList(data);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    const cleanName = fullName.trim();
    const cleanPass = password.trim();

    if (!cleanName || !cleanPass) {
      setStatusMsg({ text: 'Please enter both Name and Password.', type: 'error' });
      return;
    }

    if (cleanPass.length < 6) {
      setStatusMsg({ text: 'Password must be at least 6 characters long.', type: 'error' });
      return;
    }

    setCreating(true);
    try {
      await createCustomUserByAdmin({
        name: cleanName,
        pass: cleanPass,
        role: role === 'Admin' ? 'admin' : role
      });

      setStatusMsg({ text: `Successfully registered team member "${cleanName}" (${role})!`, type: 'success' });
      setFullName('');
      setPassword('');
      setRole('Admin');
      await loadUsers();
    } catch (err: any) {
      console.error('Error creating team member:', err);
      setStatusMsg({ text: err?.message || 'Failed to create team member.', type: 'error' });
    } finally {
      setCreating(false);
    }
  };

  const handleOpenEditModal = (u: UserDoc) => {
    setEditingUser(u);
    setEditDisplayName(u.displayName || u.username || '');
    setEditRole(u.role ? (u.role === 'admin' ? 'Admin' : u.role) : 'Admin');
    setEditTitle(u.title || '');
    setEditPhotoURL(u.photoURL || '');
    setEditBio(u.bio || '');
    setEditNewPassword('');
  };

  const handleSaveMemberEdits = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    const cleanName = editDisplayName.trim();
    if (!cleanName) {
      setStatusMsg({ text: 'Member name cannot be empty.', type: 'error' });
      return;
    }

    if (editNewPassword && editNewPassword.trim().length < 6) {
      setStatusMsg({ text: 'New password must be at least 6 characters long.', type: 'error' });
      return;
    }

    setUpdatingMember(true);
    try {
      await updateTeamMemberDetailsAndAuth(editingUser.uid, {
        displayName: cleanName,
        username: cleanName,
        role: editRole,
        title: editTitle.trim(),
        photoURL: editPhotoURL.trim(),
        bio: editBio.trim(),
        newPassword: editNewPassword.trim() || undefined,
        currentTempPass: editingUser.tempPass
      });

      setStatusMsg({ text: `Successfully updated details for "${cleanName}"!`, type: 'success' });
      setEditingUser(null);
      await loadUsers();
    } catch (err: any) {
      console.error('Error updating team member:', err);
      setStatusMsg({ text: err?.message || 'Failed to update team member.', type: 'error' });
    } finally {
      setUpdatingMember(false);
    }
  };

  const handleDeleteUser = async (u: UserDoc) => {
    setDeletingUid(u.uid);
    try {
      await deleteFirestoreUserDoc(u.uid, u.email, u.tempPass);
      setConfirmDeleteUser(null);
      await loadUsers();
      setStatusMsg({ text: `Removed member "${u.displayName || u.email}" from team directory.`, type: 'success' });
    } catch (err: any) {
      console.error('Error deleting user:', err);
      setStatusMsg({ text: 'Failed to delete team member.', type: 'error' });
    } finally {
      setDeletingUid(null);
    }
  };

  const getRoleBadgeStyle = (userRole: string) => {
    switch (userRole?.toLowerCase()) {
      case 'admin':
        return 'bg-purple-500/10 text-purple-700 border-purple-500/20';
      case 'content editor':
      case 'editor':
        return 'bg-blue-500/10 text-blue-700 border-blue-500/20';
      case 'seo specialist':
        return 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20';
      case 'blog contributor':
      default:
        return 'bg-[#df7e44]/10 text-[#df7e44] border-[#df7e44]/20';
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto" id="team-members-tab">
      {/* Header Banner */}
      <div className="bg-[#1c2433] border border-[#2e3c54] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#df7e44] text-xs font-mono font-bold uppercase mb-1">
            <Users className="w-4 h-4" />
            <span>Access Control & Permissions</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">Team Members Directory</h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Register new team members, edit full member profiles, update passwords, assign publishing roles, and manage permissions across your organization.
          </p>
        </div>
        <button
          onClick={loadUsers}
          className="px-4 py-2 bg-[#2a364f] hover:bg-[#384869] text-stone-200 text-xs font-mono rounded-xl border border-[#3e5073] flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Directory</span>
        </button>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-xl text-xs font-mono border flex items-center gap-3 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Register New Team Member Form */}
      <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="border-b border-[#e6dec9]/60 pb-4">
          <div className="flex items-center gap-2 text-[#df7e44] text-xs font-mono font-bold uppercase mb-1">
            <UserPlus className="w-4 h-4" />
            <span>Add New User Account</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-[#181512]">Register New Team Member</h3>
        </div>

        <form onSubmit={handleCreateTeamMember} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              <span>Full Name / Username *</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Sarah Jenkins"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] flex items-center gap-1">
              <Key className="w-3.5 h-3.5" />
              <span>Login Password *</span>
            </label>
            <input
              type="password"
              required
              placeholder="Min 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
            />
          </div>

          {/* Role Assignment */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>Assigned Role</span>
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as TeamRole)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44] font-medium"
            >
              <option value="Admin">Admin (Full Control)</option>
              <option value="Content Editor">Content Editor</option>
              <option value="Blog Contributor">Blog Contributor</option>
              <option value="SEO Specialist">SEO Specialist</option>
            </select>
          </div>

          <div className="md:col-span-2 lg:col-span-4 pt-2 flex justify-end">
            <button
              type="submit"
              disabled={creating}
              className="px-6 py-3 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center gap-2 cursor-pointer"
            >
              {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
              <span>Register Team Member</span>
            </button>
          </div>
        </form>
      </div>

      {/* Team Directory Table */}
      <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="border-b border-[#e6dec9]/60 pb-4 flex justify-between items-center">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#181512]">Registered Team Members</h3>
            <p className="text-xs text-[#8c7e73] font-mono mt-0.5">
              Active team directory synced with Firebase Auth & Firestore
            </p>
          </div>
          <span className="px-3 py-1 bg-[#df7e44]/10 text-[#df7e44] text-xs font-mono font-bold rounded-full border border-[#df7e44]/20">
            {usersList.length} Active Member{usersList.length !== 1 ? 's' : ''}
          </span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs font-mono text-[#8c7e73] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#df7e44]" />
            <span>Loading team directory...</span>
          </div>
        ) : usersList.length === 0 ? (
          <div className="py-12 text-center text-xs font-mono text-[#8c7e73] border border-dashed border-[#e6dec9] rounded-2xl">
            No team members registered yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-[#e6dec9] text-[#8c7e73] uppercase text-[10px] tracking-wider bg-[#FAF7F2]">
                  <th className="py-3 px-4 rounded-l-xl">Team Member</th>
                  <th className="py-3 px-4">Assigned Role</th>
                  <th className="py-3 px-4">Title / Position</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6dec9]/60">
                {usersList.map((u) => {
                  const isCurrent = currentUser?.uid === u.uid;
                  const displayRole = u.role === 'admin' ? 'Admin' : (u.role || 'Blog Contributor');

                  return (
                    <tr key={u.uid} className="hover:bg-[#FAF7F2]/60 transition-colors">
                      <td className="py-4 px-4 font-bold text-[#181512] flex items-center gap-3">
                        {u.photoURL ? (
                          <img
                            src={u.photoURL}
                            alt={u.displayName || 'Avatar'}
                            className="w-9 h-9 rounded-full object-cover border border-[#e6dec9] shrink-0"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-[#1c2433] text-white flex items-center justify-center font-bold text-xs uppercase shrink-0">
                            {(u.displayName || u.username || 'U')[0]}
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <span>{u.displayName || u.username || 'Team Member'}</span>
                            {isCurrent && (
                              <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[9px] font-bold">
                                You
                              </span>
                            )}
                          </div>
                          {u.bio && (
                            <p className="text-[10px] text-[#8c7e73] font-normal truncate max-w-xs mt-0.5">
                              {u.bio}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${getRoleBadgeStyle(displayRole)}`}>
                          {displayRole}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-[#8c7e73]">
                        {u.title || <span className="text-stone-300 font-normal italic">Unspecified</span>}
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal(u)}
                            className="px-3 py-1.5 bg-[#df7e44]/10 hover:bg-[#df7e44]/20 text-[#df7e44] border border-[#df7e44]/30 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit Details</span>
                          </button>

                          {!isCurrent && (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteUser(u)}
                              className="px-3 py-1.5 bg-white hover:bg-red-50 text-red-600 border border-red-200 hover:border-red-300 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Team Member Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 border border-[#e6dec9] shadow-2xl space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-[#e6dec9]/60 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#df7e44]/10 rounded-xl text-[#df7e44]">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#181512]">Edit Team Member Details</h3>
                  <p className="text-xs text-[#8c7e73] font-mono">Update account details, role, avatar, and password</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="p-1.5 hover:bg-stone-100 rounded-lg text-[#8c7e73] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMemberEdits} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  <span>Full Name / Display Name *</span>
                </label>
                <input
                  type="text"
                  required
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] font-semibold focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* Role & Title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>Assigned Role</span>
                  </label>
                  <select
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44] font-medium"
                  >
                    <option value="Admin">Admin (Full Control)</option>
                    <option value="Content Editor">Content Editor</option>
                    <option value="Blog Contributor">Blog Contributor</option>
                    <option value="SEO Specialist">SEO Specialist</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Job Title / Position</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lead Managing Editor"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                  />
                </div>
              </div>

              {/* Avatar Image Widget */}
              <ImageInputWidget
                label="Profile Picture / Avatar Image"
                value={editPhotoURL}
                onChange={(url) => setEditPhotoURL(url)}
                placeholder="https://images.unsplash.com/... or upload photo"
              />

              {/* Bio / Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73]">
                  Short Bio / Author Description
                </label>
                <textarea
                  rows={2}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  placeholder="Brief bio about team member..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* Change Password Field */}
              <div className="space-y-1.5 bg-[#FAF7F2] p-4 rounded-xl border border-[#e6dec9]">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] flex items-center gap-1">
                  <Key className="w-3.5 h-3.5 text-[#df7e44]" />
                  <span>Change Login Password (Optional)</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter new password (min 6 chars) or leave blank to keep existing"
                  value={editNewPassword}
                  onChange={(e) => setEditNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
                <p className="text-[10px] text-[#8c7e73] font-mono mt-1">
                  Updating the password will update their authentication credentials and directory passcode.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#e6dec9]/60">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2.5 border border-[#e6dec9] rounded-xl text-xs font-mono text-[#8c7e73] hover:text-[#181512] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingMember}
                  className="px-6 py-2.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white rounded-xl text-xs font-mono font-bold uppercase flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {updatingMember ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  <span>Save Member Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete User Confirmation Modal */}
      {confirmDeleteUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#e6dec9] shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="p-2 bg-red-100 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#181512]">Confirm Member Removal</h3>
            </div>

            <p className="text-xs text-[#8c7e73] leading-relaxed">
              Are you sure you want to remove <strong className="text-[#181512]">{confirmDeleteUser.displayName || confirmDeleteUser.email}</strong> from the team directory? They will no longer be able to log in to the admin portal.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteUser(null)}
                className="px-4 py-2 border border-[#e6dec9] rounded-xl text-xs font-mono text-[#8c7e73] hover:text-[#181512] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDeleteUser(confirmDeleteUser)}
                disabled={deletingUid === confirmDeleteUser.uid}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                {deletingUid === confirmDeleteUser.uid && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Remove Member</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
