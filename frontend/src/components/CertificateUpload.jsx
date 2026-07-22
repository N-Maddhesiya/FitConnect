import { useState } from 'react';
import api from '../services/api';

export default function CertificateUpload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setStatus('Choose a JPG, PNG, or PDF file.');

    try {
      setStatus('Uploading...');
      const formData = new FormData();
      formData.append('certificate', file);

      const { data } = await api.post('/trainers/upload-certificate', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      onUploaded?.(data.profile);
      setStatus('Certificate uploaded successfully.');
      setFile(null);
    } catch (error) {
      setStatus(error.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <form onSubmit={handleUpload} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
      <h3 className="text-lg font-semibold text-slate-900">Certificate Upload</h3>
      <p className="mt-1 text-sm text-slate-500">Upload JPG, PNG, or PDF. Max size 5MB.</p>

      <div className="mt-4 flex flex-col gap-3">
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="text-sm text-slate-600"
        />
        <button className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800">
          Upload certificate
        </button>
      </div>

      {status && <p className="mt-3 text-sm text-slate-600">{status}</p>}
    </form>
  );
}
