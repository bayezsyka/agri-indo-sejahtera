import CommodityCard from '../data-display/CommodityCard';
import EmptyState from '../feedback/EmptyState';

export default function ProductGrid({ commodities = [] }) {
    if (!commodities.length) {
        return (
            <EmptyState
                title="Belum ada data komoditas"
                description="Daftar pasokan komoditas dapat ditambahkan kembali setelah data internal diperbarui."
            />
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {commodities.map((commodity) => (
                <CommodityCard key={commodity.name} title={commodity.name} description={commodity.description} />
            ))}
        </div>
    );
}
