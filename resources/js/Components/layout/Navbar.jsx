import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';

import { company, navItems } from '../../constants/companyProfile';
import Button from '../ui/Button';
import Container from '../ui/Container';

function isActive(currentUrl, href) {
    if (href === '/') {
        return currentUrl === '/';
    }

    return currentUrl.startsWith(href);
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { url } = usePage();

    return (
        <header className="fixed top-0 z-50 w-full border-b border-ais-forest/10 bg-ais-forest/95 text-white backdrop-blur">
            <Container className="flex h-20 items-center justify-between gap-6">
                <Link href={route('home')} className="shrink-0">
                    <div className="text-lg font-extrabold tracking-[0.18em] text-white">{company.shortName}</div>
                    <div className="text-xs text-white/65">{company.name.replace('PT ', '')}</div>
                </Link>

                <nav className="hidden items-center gap-1 lg:flex">
                    {navItems.map((item) => (
                        <Link
                            key={item.routeName}
                            href={route(item.routeName)}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                                isActive(url, item.href) ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden lg:block">
                    <Button href={route('contact')} variant="primary">
                        Hubungi
                    </Button>
                </div>

                <button
                    type="button"
                    className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm font-semibold lg:hidden"
                    onClick={() => setIsOpen((current) => !current)}
                >
                    Menu
                </button>
            </Container>

            {isOpen ? (
                <div className="border-t border-white/10 bg-ais-forest lg:hidden">
                    <Container className="flex flex-col gap-2 py-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.routeName}
                                href={route(item.routeName)}
                                className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                                    isActive(url, item.href) ? 'bg-white/10 text-white' : 'text-white/75'
                                }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Button href={route('contact')} variant="primary" className="mt-2 w-full">
                            Hubungi
                        </Button>
                    </Container>
                </div>
            ) : null}
        </header>
    );
}
