import { route } from 'ziggy-js';

import { company, contact } from '../../constants/companyProfile';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function ContactCta() {
    return (
        <section className="mt-20">
            <Container>
                <div className="relative overflow-hidden rounded-[2rem] bg-ais-forest px-6 py-10 text-white sm:px-10 sm:py-12">
                    <div className="absolute inset-0 bg-ais-grid bg-[size:48px_48px] opacity-10" />
                    <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                        <div className="max-w-3xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">Kontak PT AIS</p>
                            <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
                                Diskusikan kebutuhan pasokan pangan dengan alur komunikasi yang jelas.
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                                {company.shortName} berfokus pada perdagangan dan pasokan komoditas pangan/hortikultura
                                dengan pendekatan yang rapi, terukur, dan mudah ditindaklanjuti.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button href={route('contact')} variant="primary">
                                Hubungi PT AIS
                            </Button>
                            <Button href={contact.whatsapp} external variant="outline">
                                Hubungi via WhatsApp
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
