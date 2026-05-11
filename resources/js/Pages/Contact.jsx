import { Head, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

import ContactForm from '../Components/form/ContactForm';
import InfoList from '../Components/data-display/InfoList';
import PublicLayout from '../Components/layout/PublicLayout';
import Button from '../Components/ui/Button';
import Card from '../Components/ui/Card';
import Container from '../Components/ui/Container';
import PageHero from '../Components/ui/PageHero';
import { company, contact } from '../constants/companyProfile';
import { showError, showSuccess } from '../lib/swal';

export default function Contact() {
    const { flash = {} } = usePage().props;

    useEffect(() => {
        if (flash.success) {
            showSuccess(flash.success);
        }

        if (flash.error) {
            showError(flash.error);
        }
    }, [flash.error, flash.success]);

    const infoItems = [
        { label: 'Alamat', value: company.address },
        { label: 'Telepon', value: company.phone },
        { label: 'Area Kerja', value: contact.area },
        { label: 'Ruang Lingkup', value: company.scope },
    ];

    return (
        <PublicLayout>
            <Head title="Kontak" />

            <PageHero
                title="Kontak"
                description="Sampaikan kebutuhan pasokan, rencana kerja sama, atau pertanyaan umum melalui form berikut atau kanal komunikasi langsung yang tersedia."
                chips={['Brebes', 'Gudang dan Distribusi', 'Komunikasi Bisnis']}
            />

            <section className="pt-16">
                <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="space-y-6">
                        <Card className="section-muted">
                            <InfoList items={infoItems} />
                        </Card>

                        <Card>
                            <h2 className="text-2xl font-semibold text-ais-forest">Hubungi via WhatsApp</h2>
                            <p className="mt-3 text-sm leading-7 text-ais-ink/80 sm:text-base">
                                Untuk komunikasi yang lebih cepat, PT AIS juga dapat dihubungi melalui WhatsApp pada
                                nomor yang tersedia.
                            </p>
                            <div className="mt-6">
                                <Button href={contact.whatsapp} external variant="whatsapp">
                                    Hubungi via WhatsApp
                                </Button>
                            </div>
                        </Card>
                    </div>

                    <div>
                        <ContactForm />
                    </div>
                </Container>
            </section>
        </PublicLayout>
    );
}
