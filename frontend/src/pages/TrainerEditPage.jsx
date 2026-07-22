import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function TrainerEditPage() {
  const [form, setForm] = useState({
    name: '',
    photoUrl: '',
    bio: '',
    skills: '',
    experience: '',
    location: '',
    availability: ''
  });
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/trainers/profile');
        setForm({
          name: data.name || '',
          photoUrl: data.photoUrl || '',
          bio: data.bio || '',
          skills: data.skills?.join(', ') || '',
          experience: data.experience || '',
          location: data.location || '',
          availability: data.availability || ''
        });
      } catch (error) {
        setStatus(error.response?.data?.message || 'Failed to load profile');
      }
    };
    load();
  }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      setStatus('Saving...');
      await api.put('/trainers/profile', form);
      setStatus('Profile updated successfully.');
      setTimeout(() => navigate('/trainer/dashboard'), 700);
    } catch (error) {
      setStatus(error.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <form onSubmit={save} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <h1 className="text-2xl font-semibold text-slate-900">Edit profile</h1>
        <p className="mt-2 text-sm text-slate-500">Update your public trainer profile.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900" />
          <input value={form.photoUrl} onChange={(e) => setForm({ ...form, photoUrl: e.target.value })} placeholder="Profile photo URL" className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900" />
          <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Bio" rows="4" className="md:col-span-2 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900" />
          <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Skills (comma separated)" className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900" />
          <input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="Experience" className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900" />
          <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location" className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900" />
          <input value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} placeholder="Availability" className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900" />
        </div>

        {status && <p className="mt-4 text-sm text-slate-600">{status}</p>}

        <button className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800">
          Save changes
        </button>
      </form>
    </div>
  );
}
