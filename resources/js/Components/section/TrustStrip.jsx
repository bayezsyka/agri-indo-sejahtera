import Container from '../ui/Container';

export default function TrustStrip({ items }) {
    return (
        <section className="-mt-6 relative z-10">
            <Container>
                <div className="section-surface px-6 py-5">
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {items.map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl border border-ais-forest/10 bg-ais-cream px-4 py-4 text-sm font-semibold text-ais-forest"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
