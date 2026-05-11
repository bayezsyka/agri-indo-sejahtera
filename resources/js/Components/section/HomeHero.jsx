import { route } from 'ziggy-js';

import { company, stats } from '../../constants/companyProfile';
import StatCard from '../data-display/StatCard';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function HomeHero() {
    return (
        <section className="relative flex h-screen min-h-[700px] items-center overflow-hidden bg-ais-forest text-white">
            <div className="absolute inset-0 bg-ais-grid bg-[size:54px_54px] opacity-10" />
            <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-ais-leaf/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-ais-earth/20 blur-3xl" />

            <Container className="relative grid gap-8 pb-8 pt-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pt-28">
                <div className="max-w-3xl">
                    <Badge variant="dark" className="bg-white/10 text-white ring-1 ring-white/10">
                        PT Agri Indo Sejahtera
                    </Badge>
                    <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                        Mitra Tata Pasok Komoditas Pangan dari Brebes
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base lg:text-lg">
                        PT Agri Indo Sejahtera bergerak dalam perdagangan dan pasokan komoditas pangan/hortikultura,
                        dengan jejak kegiatan pada bawang merah, bawang putih, dan sejumlah komoditas pangan lain.
                    </p>
                    <p className="mt-3 max-w-2xl text-xs leading-6 text-white/65 sm:text-sm">{company.tagline}</p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <Button href={route('contact')} variant="primary" size="lg">
                            Hubungi PT AIS
                        </Button>
                        <Button href={route('products')} variant="outline" size="lg">
                            Lihat Produk
                        </Button>
                    </div>
                </div>

                <div className="section-surface overflow-hidden border-white/10 bg-white/10 p-5 text-white shadow-none backdrop-blur-xl sm:p-6">
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 sm:p-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">Ringkasan Profil</p>
                        <h2 className="mt-2 font-serif text-2xl font-semibold">{company.shortName}</h2>
                        <p className="mt-3 text-xs leading-6 text-white/75 sm:text-sm sm:leading-7">{company.description}</p>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {stats.map((stat) => (
                            <StatCard key={stat.label} label={stat.label} value={stat.value} inverted />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
