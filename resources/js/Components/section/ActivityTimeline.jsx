import EmptyState from '../feedback/EmptyState';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

export default function ActivityTimeline({ activities = [] }) {
    if (!activities.length) {
        return (
            <EmptyState
                title="Belum ada jejak kegiatan"
                description="Jejak kegiatan publik perusahaan akan ditampilkan setelah data tersedia."
            />
        );
    }

    return (
        <div className="space-y-5">
            {activities.map((activity, index) => (
                <div key={`${activity.title}-${activity.year}`} className="relative pl-8">
                    {index !== activities.length - 1 ? (
                        <span className="absolute left-[11px] top-11 h-[calc(100%-1rem)] w-px bg-ais-leaf/30" />
                    ) : null}
                    <span className="absolute left-0 top-8 h-6 w-6 rounded-full border-4 border-ais-cream bg-ais-leaf" />
                    <Card className="bg-white/90">
                        <Badge variant="leaf">{activity.year}</Badge>
                        <h3 className="mt-4 text-xl font-semibold text-ais-forest">{activity.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-ais-ink/80 sm:text-base">{activity.description}</p>
                    </Card>
                </div>
            ))}
        </div>
    );
}
