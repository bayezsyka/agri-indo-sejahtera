export default function InfoList({ items }) {
    return (
        <dl className="space-y-4">
            {items.map((item) => (
                <div key={item.label} className="border-b border-ais-forest/10 pb-4 last:border-b-0 last:pb-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ais-earth">{item.label}</dt>
                    <dd className="mt-2 text-sm leading-7 text-ais-ink/80 sm:text-base">{item.value}</dd>
                </div>
            ))}
        </dl>
    );
}
