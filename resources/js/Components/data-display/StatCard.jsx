export default function StatCard({ label, value, inverted = false }) {
    return (
        <div
            className={`rounded-[1.5rem] border px-5 py-4 ${
                inverted
                    ? 'border-white/15 bg-white/10 text-white'
                    : 'border-ais-forest/10 bg-white text-ais-ink'
            }`}
        >
            <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${inverted ? 'text-white/70' : 'text-ais-earth'}`}>
                {label}
            </p>
            <p className="mt-2 text-lg font-semibold">{value}</p>
        </div>
    );
}
