export default function FormTextarea({ label, name, value, onChange, error, placeholder, required = false, rows = 5 }) {
    return (
        <label className="block">
            <span className="text-sm font-semibold text-ais-forest">{label}</span>
            <textarea
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                rows={rows}
                placeholder={placeholder}
                className="mt-2 block w-full rounded-2xl border-ais-forest/15 bg-white px-4 py-3 text-sm text-ais-ink placeholder:text-ais-ink/35 focus:border-ais-leaf focus:ring-ais-leaf/30"
            />
            {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
        </label>
    );
}
