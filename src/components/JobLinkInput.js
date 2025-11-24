export default function JobLinkInput({ value, onChange, onSubmit }) {
  return (
    <div className="w-full">
      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide" htmlFor="job-link">
        Job Description Link
      </label>
      <div className="relative group">
        <input
          id="job-link"
          type="url"
          placeholder="Paste LinkedIn or Indeed URL here..."
          className="w-full px-5 py-4 bg-white border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-900 placeholder:text-slate-400 font-medium group-hover:border-slate-300"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          🔗
        </div>
      </div>
    </div>
  );
}
