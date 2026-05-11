import { Head } from '@inertiajs/react';

import PublicLayout from '../Components/layout/PublicLayout';
import CertificationCard from '../Components/section/CertificationCard';
import Container from '../Components/ui/Container';
import PageHero from '../Components/ui/PageHero';
import SectionHeader from '../Components/ui/SectionHeader';
import { certifications } from '../constants/companyProfile';

export default function Certifications() {
    return (
        <PublicLayout>
            <Head title="Sertifikasi" />

            <PageHero
                title="Sertifikasi"
                description="Sertifikasi mutu dan keamanan pangan menjadi bagian penting dalam membangun tata pasok yang lebih tertib dan dapat ditelusuri."
                chips={['Mutu Pasokan', 'Food Trading and Supply', 'Verifikasi Data']}
            />

            <section className="pt-16">
                <Container>
                    <SectionHeader
                        eyebrow="Mutu"
                        title="Informasi sertifikasi yang ditampilkan secara hati-hati"
                        description="PT AIS menampilkan sertifikasi ini sebagai bagian dari profil usaha, dengan catatan bahwa verifikasi dokumen resmi tetap perlu dilakukan untuk kebutuhan formal."
                    />
                    <div className="mt-10 grid gap-6">
                        {certifications.map((certification) => (
                            <CertificationCard key={certification.number} certification={certification} />
                        ))}
                    </div>
                    <p className="mt-8 text-sm leading-7 text-ais-ink/65">
                        Data sertifikasi pada halaman ini perlu diverifikasi kembali sebelum dipakai pada dokumen legal,
                        penawaran formal, atau publikasi resmi lain.
                    </p>
                </Container>
            </section>
        </PublicLayout>
    );
}
