import { Head } from '@inertiajs/react';

import PublicLayout from '../Components/layout/PublicLayout';
import ProductGrid from '../Components/section/ProductGrid';
import Container from '../Components/ui/Container';
import PageHero from '../Components/ui/PageHero';
import SectionHeader from '../Components/ui/SectionHeader';
import { commodities } from '../constants/companyProfile';

export default function Products() {
    return (
        <PublicLayout>
            <Head title="Produk & Pasokan" />

            <PageHero
                title="Produk & Pasokan"
                description="Ringkasan komoditas berikut dirangkai dari jejak publik perusahaan serta konteks perdagangan dan pasokan yang pernah disebutkan."
                chips={['Komoditas Hortikultura', 'Perdagangan Pangan', 'Pasokan Terkurasi']}
            />

            <section className="pt-16">
                <Container>
                    <SectionHeader
                        eyebrow="Komoditas"
                        title="Komoditas utama dan pelengkap dalam alur perdagangan PT AIS"
                        description="Penyajian daftar ini ditujukan sebagai profil umum perusahaan dan tidak dimaksudkan sebagai penawaran resmi tanpa konfirmasi lanjutan."
                    />
                    <div className="mt-10">
                        <ProductGrid commodities={commodities} />
                    </div>
                    <p className="mt-8 text-sm leading-7 text-ais-ink/65">
                        Daftar ini disusun berdasarkan jejak publik dan perlu dikonfirmasi kembali untuk kebutuhan
                        penawaran resmi.
                    </p>
                </Container>
            </section>
        </PublicLayout>
    );
}
