import { useEffect, useState } from 'react';
import api from '../services/api';
import CertificateUpload from '../components/CertificateUpload';

export default function TrainerDashboardPage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadProfile = async () => {
    try {
      const { data } = await api.get('/trainers/profile');
      setProfile(data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-10 text-slate-500">Loading dashboard...</div>;
  }

  if (!profile) {
    return <div className="mx-auto max-w-5xl px-4 py-10 text-red-600">{message}</div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-4">
            <img
              src={profile.photoUrl || 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(profile.name)}
              alt={profile.name}
              className="h-20 w-20 rounded-2xl object-cover ring-1 ring-slate-200"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold text-slate-900">{profile.name}</h1>
                {profile.isVerified && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Verified
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-500">{profile.location || 'Location not set'}</p>
            </div>
          </div>

          <div className="mt-5">
            <a href="/trainer/edit" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Edit profile
            </a>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Bio</p>
              <p className="mt-1 text-sm text-slate-700">{profile.bio || 'No bio yet.'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Skills</p>
              <p className="mt-1 text-sm text-slate-700">{profile.skills?.join(', ') || 'No skills added.'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Experience</p>
              <p className="mt-1 text-sm text-slate-700">{profile.experience || '-'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Availability</p>
              <p className="mt-1 text-sm text-slate-700">{profile.availability || '-'}</p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-900">Certificate status</p>
            <p className="mt-1 text-sm text-slate-600">
              {profile.isVerified
                ? 'Verified trainer badge is active.'
                : profile.certificateName
                  ? `Uploaded: ${profile.certificateName} (pending verification)`
                  : 'No certificate uploaded yet.'}
            </p>
          </div>
        </div>

        <CertificateUpload onUploaded={setProfile} />
      </div>
    </div>
  );
}
