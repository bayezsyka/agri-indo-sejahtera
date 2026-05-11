import { Link } from '@inertiajs/react';

const variants = {
    primary: 'bg-ais-leaf text-white hover:bg-ais-forest',
    secondary: 'bg-white text-ais-forest ring-1 ring-ais-forest/15 hover:bg-ais-wheat',
    ghost: 'bg-transparent text-ais-forest hover:bg-ais-forest/5',
    outline: 'bg-transparent text-white ring-1 ring-white/35 hover:bg-white/10',
    whatsapp: 'bg-ais-forest text-white hover:bg-ais-ink',
};

const sizes = {
    sm: 'px-4 py-2.5 text-sm',
    md: 'px-5 py-3 text-sm sm:text-base',
    lg: 'px-6 py-3.5 text-base',
};

function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}

export default function Button({
    href,
    external = false,
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    disabled = false,
    ...props
}) {
    const classes = cn(
        'inline-flex items-center justify-center rounded-full font-semibold tracking-[0.01em] transition duration-200 focus:outline-none focus:ring-2 focus:ring-ais-leaf/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        sizes[size],
        className,
    );

    const isExternalHref = external || href?.startsWith('mailto:') || href?.startsWith('tel:');

    if (href && !isExternalHref) {
        return (
            <Link href={href} className={classes} {...props}>
                {children}
            </Link>
        );
    }

    if (href) {
        return (
            <a
                href={href}
                className={classes}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                {...props}
            >
                {children}
            </a>
        );
    }

    return (
        <button className={classes} disabled={disabled} {...props}>
            {children}
        </button>
    );
}
