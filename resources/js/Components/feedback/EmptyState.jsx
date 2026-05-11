import Card from '../ui/Card';

export default function EmptyState({ title, description }) {
    return (
        <Card className="text-center">
            <h3 className="text-xl font-semibold text-ais-forest">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-ais-ink/75 sm:text-base">{description}</p>
        </Card>
    );
}
