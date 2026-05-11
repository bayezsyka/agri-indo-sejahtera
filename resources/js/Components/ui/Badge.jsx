const variants = {
    default: 'bg-ais-wheat text-ais-earth',
    leaf: 'bg-ais-leaf/10 text-ais-forest',
    outline: 'border border-ais-forest/15 bg-white text-ais-forest',
    dark: 'bg-ais-forest text-white',
};

export default function Badge({ children, variant = 'default', className = '' }) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${variants[variant]} ${className}`}
        >
            {children}
        </span>
    );
}
