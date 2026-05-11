import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

import { company, contact, navItems } from '../../constants/companyProfile';
import Container from '../ui/Container';

export default function Footer() {
    return (
        <footer className="mt-24 bg-ais-forest text-white">
            <Container className="py-14">
                <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_1fr]">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/65">{company.shortName}</p>
                        <h2 className="mt-4 font-serif text-3xl font-semibold">{company.name}</h2>
                        <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">{company.description}</p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">Kontak</h3>
                        <div className="mt-4 space-y-3 text-sm leading-7 text-white/80 sm:text-base">
                            <p>{company.address}</p>
                            <p>{company.phone}</p>
                            <p>{contact.emphasis}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">Menu Cepat</h3>
                        <div className="mt-4 grid gap-2 text-sm sm:text-base">
                            {navItems.map((item) => (
                                <Link
                                    key={item.routeName}
                                    href={route(item.routeName)}
                                    className="text-white/80 transition hover:text-white"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-6 text-sm leading-7 text-white/65">
                    Informasi perusahaan pada website ini disusun sebagai profil usaha dan dapat diperbarui sesuai dokumen resmi terbaru.
                </div>
            </Container>
        </footer>
    );
}
