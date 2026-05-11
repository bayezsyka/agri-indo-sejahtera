import { Head } from '@inertiajs/react';

import PublicLayout from '../Components/layout/PublicLayout';
import ActivityTimeline from '../Components/section/ActivityTimeline';
import ContactCta from '../Components/section/ContactCta';
import HomeHero from '../Components/section/HomeHero';
import ProductGrid from '../Components/section/ProductGrid';
import TrustStrip from '../Components/section/TrustStrip';
import Container from '../Components/ui/Container';
import SectionHeader from '../Components/ui/SectionHeader';
import { activities, commodities } from '../constants/companyProfile';

const trustItems = ['Perseroan Terbatas', 'Food Trading and Supply', 'Klampok Brebes', 'Komoditas Hortikultura'];

export default function Home() {
    return (
        <PublicLayout>
            <Head title="Beranda" />

            <HomeHero />
            <TrustStrip items={trustItems} />

            <section className="pt-20">
                <Container>
                    <SectionHeader
                        eyebrow="Produk"
                        title="Pasokan komoditas yang disusun dari jejak publik perusahaan"
                        description="Ringkasan produk dan pasokan ini disajikan dengan bahasa yang hati-hati untuk menjaga akurasi informasi publik perusahaan."
                    />
                    <div className="mt-10">
                        <ProductGrid commodities={commodities} />
                    </div>
                </Container>
            </section>

            <section className="pt-20">
                <Container>
                    <SectionHeader
                        eyebrow="Kegiatan"
                        title="Jejak kegiatan publik yang menggambarkan peran PT AIS"
                        description="Beberapa kegiatan berikut menunjukkan keterlibatan perusahaan dalam gudang, distribusi, dan alur perdagangan komoditas pangan."
                    />
                    <div className="mt-10">
                        <ActivityTimeline activities={activities.slice(0, 3)} />
                    </div>
                </Container>
            </section>

            <ContactCta />
        </PublicLayout>
    );
}
