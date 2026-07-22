import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function TrainerDetailsPage() {
  const { id } = useParams();
  const [trainer, setTrainer] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get(`/trainers/${id}`);
        setTrainer(data);
      } catch (error) {
        setStatus('Trainer not found');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const sendRequest = async () => {
    try {
      await api.post('/requests/send', {
        trainerProfileId: trainer._id,
        message: `Hi ${trainer.name}, I am interested in your profile.`
      });
      setStatus('Request sent successfully');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Could not send request');
    }
  };

  if (status && !trainer) {
    return <div className="mx-auto max-w-5xl px-4 py-10 text-red-600">{status}</div>;
  }

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-10 text-slate-500">Loading profile...</div>;
  }

  if (!trainer) {
    return <div className="mx-auto max-w-5xl px-4 py-10 text-slate-500">No profile found.</div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <img
            src={trainer.photoUrl || 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(trainer.name)}
            alt={trainer.name}
            className="h-28 w-28 rounded-3xl object-cover ring-1 ring-slate-200"
          />

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-semibold text-slate-900">{trainer.name}</h1>
              {trainer.isVerified && (
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Verified
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-500">{trainer.location || 'Location not set'}</p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">{trainer.bio || 'No bio added.'}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {trainer.skills?.map((skill) => (
                <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Experience</p>
                <p className="mt-1 text-sm font-medium text-slate-900">{trainer.experience || '-'}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Availability</p>
                <p className="mt-1 text-sm font-medium text-slate-900">{trainer.availability || '-'}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">Certificate</p>
                <p className="mt-1 text-sm font-medium text-slate-900">
                  {trainer.certificateName || 'Not uploaded'}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {user?.role === 'gym_owner' && (
                <button onClick={sendRequest} className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800">
                  Send Request
                </button>
              )}
              {trainer.certificateUrl && (
                <a href={trainer.certificateUrl} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  View certificate
                </a>
              )}
            </div>

            {status && <p className="mt-4 text-sm text-slate-600">{status}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
