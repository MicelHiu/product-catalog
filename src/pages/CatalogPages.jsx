import { useLoaderData } from "react-router-dom";
import FilterBar from "../components/FilterBar";

export default function CataglogPage() {
    const { categories, subCategories, brands, products, selected } = useLoaderData();

    return (
        <main className="mx-auto max-w-5xl p-4 sm:p-8">
            <h1 className="mb-4 text-3xl font-bold">Product Catalog</h1>
            <FilterBar 
                categories={categories}
                subCategories={subCategories}
                brands={brands}
                selected={selected}
            />
            <ul>
                {products.map((product) => (
                    <li key={product.id}>{product.name}</li>
                ))}
            </ul>
        </main>
    )
}