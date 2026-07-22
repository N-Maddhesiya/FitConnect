import { useEffect, useState } from 'react';
import api from '../services/api';
import TrainerCard from '../components/TrainerCard';
import SearchFilters from '../components/SearchFilters';
import { useAuth } from '../context/AuthContext';

export default function SearchTrainersPage() {
  const [filters, setFilters] = useState({ skill: '', location: '', verified: '' });
  const [trainers, setTrainers] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const loadTrainers = async (query = '') => {
    try {
      setLoading(true);
      setStatus('');
      const { data } = await api.get(query ? `/trainers/search?${query}` : '/trainers');
      setTrainers(data);
    } catch (error) {
      setStatus('Failed to load trainers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrainers();
  }, []);

  const search = () => {
    const params = new URLSearchParams();
    if (filters.skill) params.set('skill', filters.skill);
    if (filters.location) params.set('location', filters.location);
    if (filters.verified) params.set('verified', filters.verified);
    loadTrainers(params.toString());
  };

  const sendRequest = async (trainer) => {
    try {
      await api.post('/requests/send', {
        trainerProfileId: trainer._id,
        message: `Hi ${trainer.name}, I would like to connect for a gym opportunity.`
      });
      setStatus(`Request sent to ${trainer.name}`);
    } catch (error) {
      setStatus(error.response?.data?.message || 'Could not send request');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold text-slate-900">Search trainers</h1>
        <p className="text-sm text-slate-500">Filter by skill, location, and verification status.</p>
      </div>

      <div className="mt-6">
        <SearchFilters filters={filters} setFilters={setFilters} onSearch={search} />
      </div>

      {status && <p className="mt-4 text-sm text-slate-600">{status}</p>}

      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500">
            Loading trainers...
          </div>
        ) : trainers.length > 0 ? (
          trainers.map((trainer) => (
            <TrainerCard
              key={trainer._id}
              trainer={trainer}
              showRequestButton={user?.role === 'gym_owner'}
              onRequest={sendRequest}
            />
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500">
            No trainers found.
          </div>
        )}
      </div>
    </div>
  );
}
