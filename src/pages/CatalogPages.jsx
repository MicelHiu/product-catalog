import { useLoaderData } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import FilterBar from "../components/FilterBar";

const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
})

export default function CatalogPage() {
    const { categories, subCategories, brands, products, selected, invalid } = useLoaderData();

    return (
        <main className="mx-auto max-w-5xl p-4 sm:p-8">
            <h1 className="mb-4 text-3xl font-bold text-text text-center">Product Catalog</h1>
            <Breadcrumb selected={selected} />
            <FilterBar
                categories={categories}
                subCategories={subCategories}
                brands={brands}
                selected={selected}
            />
            <section aria-label="Products">
                {invalid ? (
                    <p className="text-center text-dim">Product doesn't exist</p>    
                ) : (
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <li key={product.id} className="rounded border border-dim/30 bg-foreground p-4">
                                <h2 className="font-medium">{product.name}</h2>
                                <p className="mt-1">{rupiah.format(product.price)}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    )
}
