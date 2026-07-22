import { Link } from 'react-router-dom';

export default function TrainerCard({ trainer, onRequest, showRequestButton = false }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="p-5">
        <div className="flex items-center gap-4">
          <img
            src={trainer.photoUrl || 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(trainer.name || 'Trainer')}
            alt={trainer.name}
            className="h-16 w-16 rounded-2xl object-cover ring-1 ring-slate-200"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-lg font-semibold text-slate-900">{trainer.name}</h3>
              {trainer.isVerified && (
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  Verified
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500">{trainer.location || 'Location not set'}</p>
          </div>
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
          {trainer.bio || 'No bio added yet.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {trainer.skills?.slice(0, 4).map((skill) => (
            <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Experience</p>
            <p className="font-medium">{trainer.experience || '-'}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Availability</p>
            <p className="font-medium">{trainer.availability || '-'}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <Link to={`/trainers/${trainer._id}`} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
            View Profile
          </Link>
          {showRequestButton && (
            <button
              onClick={() => onRequest?.(trainer)}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Send Request
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
