import { Link } from "react-router-dom";

export default function Breadcrumb({ selected }) {
    const { category, subCategory, brand } = selected

    //setiap tingkat menyimpan filter dirinya dan induknya
    const params = new URLSearchParams()
    const items = [{ label: 'All Products', to: '/' }]
    const levels = [
        ['category', category],
        ['subcategory', subCategory],
        ['brand', brand],
    ]

    for (const [name, option] of levels) {
        if (!option) break
        params.set(name, option.id)
        items.push({ label: option.name, to: `/?${params}` })
    }

    return (
        <nav className="product-breadcrumb mb-4 text-sm" aria-label="breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
                {items.map((item, index) => (
                    <li key={item.to} className="flex items-center gap-2">
                        {index > 0 && <span aria-hidden="true" className="text-dim">/</span>}
                        {index === items.length - 1 ? (
                            <span aria-current="page" className="font-medium">{item.label}</span>
                        ) : (
                            <Link to={item.to} className="text-accent underline hover:text-text">{item.label}</Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    )
}
