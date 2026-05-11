export default function FormInput({ label, name, value, onChange, error, placeholder, type = 'text', required = false }) {
    return (
        <label className="block">
            <span className="text-sm font-semibold text-ais-forest">{label}</span>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                placeholder={placeholder}
                className="mt-2 block w-full rounded-2xl border-ais-forest/15 bg-white px-4 py-3 text-sm text-ais-ink placeholder:text-ais-ink/35 focus:border-ais-leaf focus:ring-ais-leaf/30"
            />
            {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
        </label>
    );
}
