import Button from './Button';
import Container from './Container';

export default function PageHero({ title, description, actions = [], chips = [] }) {
    return (
        <section className="relative overflow-hidden bg-ais-forest text-white">
            <div className="absolute inset-0 bg-ais-grid bg-[size:48px_48px] opacity-10" />
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-ais-leaf/20 blur-3xl" />
            <Container className="relative pb-12 pt-24 sm:pb-16 sm:pt-32">
                <div className="max-w-4xl">
                    {chips.length ? (
                        <div className="flex flex-wrap gap-2">
                            {chips.map((chip) => (
                                <span
                                    key={chip}
                                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/90"
                                >
                                    {chip}
                                </span>
                            ))}
                        </div>
                    ) : null}
                    <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
                    <p className="mt-5 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">{description}</p>
                    {actions.length ? (
                        <div className="mt-8 flex flex-wrap gap-3">
                            {actions.map((action) => (
                                <Button
                                    key={action.label}
                                    href={action.href}
                                    variant={action.variant ?? 'primary'}
                                    external={action.external}
                                >
                                    {action.label}
                                </Button>
                            ))}
                        </div>
                    ) : null}
                </div>
            </Container>
        </section>
    );
}
