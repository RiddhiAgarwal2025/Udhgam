import { useState, useEffect } from 'react';
import { User, Camera, Save } from 'lucide-react';
// import { supabase } from '../lib/supabase';
import { useApp } from '../contexts/AppContext';

export default function ProfilePage() {
  const { profile, setProfile, userId } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    institution: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        age: profile.age?.toString() || '',
        gender: profile.gender || '',
        institution: profile.institution || '',
      });
    }
  }, [profile]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!userId) return;

    setSaving(true);
    const updateData = {
      name: formData.name,
      age: formData.age ? parseInt(formData.age) : null,
      gender: formData.gender,
      institution: formData.institution,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('profiles')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (!error && data) {
      setProfile(data);
      setIsEditing(false);
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#e5e5e5] mb-2">Profile</h1>
          <p className="text-[#888]">Manage your personal information</p>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
          <div className="relative h-48 bg-gradient-to-br from-[#00a8ff]/20 to-[#0077cc]/20">
            <div className="absolute -bottom-16 left-8">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#00a8ff] to-[#0077cc] flex items-center justify-center text-white text-4xl font-bold border-4 border-[#1a1a1a]">
                  {profile?.name?.charAt(0) || 'U'}
                </div>
                <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer">
                  <Camera className="text-white" size={32} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-20 px-8 pb-8">
            <div className="flex justify-end mb-8">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-[#00a8ff] text-white rounded-lg font-medium hover:bg-[#0088dd] hover:shadow-[0_0_20px_rgba(0,168,255,0.5)] transition-all duration-300"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        name: profile?.name || '',
                        age: profile?.age?.toString() || '',
                        gender: profile?.gender || '',
                        institution: profile?.institution || '',
                      });
                    }}
                    className="px-6 py-2 bg-[#252525] text-[#e5e5e5] rounded-lg font-medium hover:bg-[#2a2a2a] transition-all duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-2 bg-[#00a8ff] text-white rounded-lg font-medium hover:bg-[#0088dd] hover:shadow-[0_0_20px_rgba(0,168,255,0.5)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save size={18} />
                    <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#888] mb-2">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5] focus:outline-none focus:border-[#00a8ff] focus:shadow-[0_0_20px_rgba(0,168,255,0.2)] transition-all duration-300"
                    placeholder="Enter your name"
                  />
                ) : (
                  <div className="bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5]">
                    {profile?.name || 'Not set'}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#888] mb-2">
                  Age
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    className="w-full bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5] focus:outline-none focus:border-[#00a8ff] focus:shadow-[0_0_20px_rgba(0,168,255,0.2)] transition-all duration-300"
                    placeholder="Enter your age"
                  />
                ) : (
                  <div className="bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5]">
                    {profile?.age || 'Not set'}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#888] mb-2">
                  Gender
                </label>
                {isEditing ? (
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="w-full bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5] focus:outline-none focus:border-[#00a8ff] focus:shadow-[0_0_20px_rgba(0,168,255,0.2)] transition-all duration-300"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Non-binary">Non-binary</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                ) : (
                  <div className="bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5]">
                    {profile?.gender || 'Not set'}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#888] mb-2">
                  Institution
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.institution}
                    onChange={(e) => handleInputChange('institution', e.target.value)}
                    className="w-full bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5] focus:outline-none focus:border-[#00a8ff] focus:shadow-[0_0_20px_rgba(0,168,255,0.2)] transition-all duration-300"
                    placeholder="Enter your institution"
                  />
                ) : (
                  <div className="bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5]">
                    {profile?.institution || 'Not set'}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-[#2a2a2a]">
              <h3 className="text-lg font-semibold text-[#e5e5e5] mb-4">Account Information</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#888] mb-2">
                    User ID
                  </label>
                  <div className="bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#666] font-mono text-sm">
                    {userId?.slice(0, 8)}...
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#888] mb-2">
                    Member Since
                  </label>
                  <div className="bg-[#252525] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#e5e5e5]">
                    {profile?.created_at
                      ? new Date(profile.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })
                      : 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
