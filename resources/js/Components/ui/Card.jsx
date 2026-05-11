function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}

export default function Card({ className = '', children, padding = 'default' }) {
    return (
        <div
            className={cn(
                'rounded-[1.75rem] border border-ais-forest/10 bg-white shadow-card',
                padding === 'compact' ? 'p-5' : 'p-6 sm:p-7',
                className,
            )}
        >
            {children}
        </div>
    );
}
