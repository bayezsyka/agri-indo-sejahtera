import { Head } from '@inertiajs/react';

import InfoList from '../Components/data-display/InfoList';
import StatCard from '../Components/data-display/StatCard';
import PublicLayout from '../Components/layout/PublicLayout';
import Badge from '../Components/ui/Badge';
import Card from '../Components/ui/Card';
import Container from '../Components/ui/Container';
import PageHero from '../Components/ui/PageHero';
import SectionHeader from '../Components/ui/SectionHeader';
import { company, stats, values } from '../constants/companyProfile';

const roleCards = [
    {
        title: 'Pengumpulan & Pengadaan',
        description:
            'Mendukung pengadaan hasil petani dan komoditas pangan lain sesuai kebutuhan perdagangan yang tercatat dalam jejak publik perusahaan.',
    },
    {
        title: 'Gudang & Kesiapan Pasok',
        description:
            'Memiliki keterkaitan dengan aktivitas gudang dan kesiapan pasok komoditas hortikultura dalam konteks distribusi pangan.',
    },
    {
        title: 'Distribusi & Perdagangan',
        description:
            'Berperan dalam alur perdagangan komoditas pangan menuju pasar yang lebih luas dengan pendekatan mutu pasokan dan ketahanan pasok.',
    },
];

export default function About() {
    const profileItems = [
        { label: 'Nama Perusahaan', value: company.name },
        { label: 'Bentuk Badan Usaha', value: company.legalForm },
        { label: 'Alamat Operasional', value: company.address },
        { label: 'Ruang Lingkup', value: company.scope },
        { label: 'Fokus Usaha', value: 'Perdagangan dan pasokan komoditas pangan/hortikultura.' },
    ];

    return (
        <PublicLayout>
            <Head title="Tentang" />

            <PageHero
                title="Tentang PT Agri Indo Sejahtera"
                description="Profil ini disusun untuk menggambarkan fokus usaha PT AIS secara profesional, hangat, dan tetap berhati-hati terhadap klaim yang membutuhkan verifikasi dokumen resmi."
                chips={['Profil Usaha', 'Brebes, Jawa Tengah', 'Food Trading and Supply']}
            />

            <section className="pt-16">
                <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <Card className="section-muted">
                        <Badge variant="leaf">Profil Ringkas</Badge>
                        <p className="mt-5 text-sm leading-7 text-ais-ink/80 sm:text-base">{company.description}</p>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {stats.map((stat) => (
                                <StatCard key={stat.label} label={stat.label} value={stat.value} />
                            ))}
                        </div>
                    </Card>

                    <Card>
                        <InfoList items={profileItems} />
                    </Card>
                </Container>
            </section>

            <section className="pt-20">
                <Container>
                    <SectionHeader
                        eyebrow="Peran"
                        title="Peran dalam Rantai Pasok"
                        description="PT AIS berfokus pada alur perdagangan yang tertata, kesiapan gudang, dan dukungan distribusi komoditas pangan secara berkesinambungan."
                    />
                    <div className="mt-10 grid gap-6 lg:grid-cols-3">
                        {roleCards.map((role) => (
                            <Card key={role.title} className="h-full">
                                <h3 className="text-xl font-semibold text-ais-forest">{role.title}</h3>
                                <p className="mt-3 text-sm leading-7 text-ais-ink/80 sm:text-base">{role.description}</p>
                            </Card>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="pt-20">
                <Container>
                    <SectionHeader
                        eyebrow="Nilai Kerja"
                        title="Prinsip kerja yang mendukung pasokan berkesinambungan"
                        description="Nilai kerja berikut merangkum pendekatan yang ingin ditampilkan PT AIS pada profil perusahaan ini."
                    />
                    <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {values.map((value) => (
                            <Card key={value} padding="compact" className="bg-ais-wheat/50">
                                <p className="text-base font-semibold text-ais-forest">{value}</p>
                            </Card>
                        ))}
                    </div>
                </Container>
            </section>
        </PublicLayout>
    );
}
