import Badge from '../ui/Badge';
import Card from '../ui/Card';

export default function CommodityCard({ title, description }) {
    return (
        <Card className="h-full">
            <Badge variant="leaf">Komoditas</Badge>
            <h3 className="mt-5 text-xl font-semibold text-ais-forest">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-ais-ink/80 sm:text-base">{description}</p>
        </Card>
    );
}
