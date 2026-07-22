import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import TrainerCard from '../components/TrainerCard';

export default function LandingPage() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/trainers');
        setFeatured(data.filter((item) => item.isVerified).slice(0, 3));
      } catch (error) {
        setFeatured([]);
      }
    };
    load();
  }, []);

  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            FitConnect · Trainer discovery
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            A clean platform for verified gym trainers and gym owners.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
            Trainers can build professional profiles, upload certificates, and show verification.
            Gym owners can search by skill, location, and trust signals before sending a request.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800">
              Get started
            </Link>
            <Link to="/search" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-white">
              Explore trainers
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Verified badges</p>
              <p className="mt-2 text-2xl font-semibold">Certificate-based trust</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-5">
              <p className="text-sm text-slate-500">Search filters</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">Skill + location</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-5">
              <p className="text-sm text-slate-500">Roles</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">Trainer / Owner</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-5">
              <p className="text-sm text-slate-500">Deployable</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">MERN + GitHub</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 lg:px-8">
        <h2 className="text-2xl font-semibold text-slate-900">Featured verified trainers</h2>
        <p className="mt-2 text-sm text-slate-500">A quick public preview of the platform.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.length > 0 ? (
            featured.map((trainer) => <TrainerCard key={trainer._id} trainer={trainer} />)
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500">
              No featured trainers yet. Seed the demo database to see sample profiles.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
