import { Head } from '@inertiajs/react';

import PublicLayout from '../Components/layout/PublicLayout';
import ActivityTimeline from '../Components/section/ActivityTimeline';
import Container from '../Components/ui/Container';
import PageHero from '../Components/ui/PageHero';
import SectionHeader from '../Components/ui/SectionHeader';
import { activities } from '../constants/companyProfile';

export default function Activities() {
    return (
        <PublicLayout>
            <Head title="Kegiatan" />

            <PageHero
                title="Kegiatan & Jejak Perusahaan"
                description="Halaman ini merangkum kegiatan publik yang pernah dikaitkan dengan PT AIS dalam konteks rantai niaga, gudang dan distribusi, serta alur ekspor komoditas pangan."
                chips={['Jejak Publik', 'Gudang dan Distribusi', 'Rantai Niaga']}
            />

            <section className="pt-16">
                <Container>
                    <SectionHeader
                        eyebrow="Jejak Kegiatan"
                        title="Rangkuman kegiatan publik yang pernah disebut"
                        description="Informasi berikut tidak dimaksudkan sebagai pernyataan legal final, melainkan sebagai jejak kegiatan yang relevan dengan profil usaha perusahaan."
                    />
                    <div className="mt-10">
                        <ActivityTimeline activities={activities} />
                    </div>
                    <p className="mt-8 text-sm leading-7 text-ais-ink/65">
                        Informasi pada halaman ini dirangkum dari jejak publik dan perlu diverifikasi kembali apabila
                        digunakan untuk dokumen resmi.
                    </p>
                </Container>
            </section>
        </PublicLayout>
    );
}
