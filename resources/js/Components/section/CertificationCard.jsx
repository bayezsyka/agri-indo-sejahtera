import Badge from '../ui/Badge';
import Card from '../ui/Card';

export default function CertificationCard({ certification }) {
    return (
        <Card className="h-full">
            <Badge variant="leaf">Sertifikasi</Badge>
            <h3 className="mt-5 font-serif text-3xl font-semibold text-ais-forest">{certification.name}</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-ais-cream p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ais-earth">Nomor Sertifikat</p>
                    <p className="mt-2 text-lg font-semibold text-ais-forest">{certification.number}</p>
                </div>
                <div className="rounded-2xl bg-ais-cream p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ais-earth">Penerbit</p>
                    <p className="mt-2 text-lg font-semibold text-ais-forest">{certification.issuer}</p>
                </div>
            </div>
            <div className="mt-5 rounded-2xl border border-ais-forest/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ais-earth">Ruang Lingkup</p>
                <p className="mt-2 text-base font-medium text-ais-ink">{certification.scope}</p>
                <p className="mt-4 text-sm leading-7 text-ais-ink/75 sm:text-base">{certification.note}</p>
            </div>
        </Card>
    );
}
