import Badge from './Badge';

export default function SectionHeader({ eyebrow, title, description, align = 'left', className = '' }) {
    const alignment = align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl';

    return (
        <div className={`${alignment} ${className}`}>
            {eyebrow ? <Badge variant="leaf">{eyebrow}</Badge> : null}
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ais-forest sm:text-4xl">{title}</h2>
            {description ? <p className="mt-4 text-base leading-7 text-ais-ink/80 sm:text-lg">{description}</p> : null}
        </div>
    );
}
