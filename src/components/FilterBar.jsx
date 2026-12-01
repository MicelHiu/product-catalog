import { useNavigation, useSearchParams } from "react-router-dom";

function FilterSelect({ label, name, value, options, disabled, onChange }) {
    return (
        <label className="flex flex-col gap-1 text-sm font-medium">
            {label}
            <span className="relative">
                <select
                    name={name}
                    value={value}
                    disabled={disabled}
                    onChange={(event) => onChange(name, event.target.value)}
                    className="peer w-full appearance-none rounded border border-dim bg-white p-2 pr-10 focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:bg-foreground disabled:text-dim"
                >
                    <option value="">Pilih {label}</option>
                    {options.map((option) => (
                        <option key={option.id} value={option.id}>
                            {option.name}
                        </option>
                    ))}
                </select>
                {/* panah custom agar jaraknya dari tepi bisa diatur */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-text peer-disabled:text-dim"
                >
                    <path d="m4 6 4 4 4-4" />
                </svg>
            </span>
        </label>
    )
}

export default function FilterBar({ categories, subCategories, brands, selected }) {
    const [searchParams, setSearchParams] = useSearchParams()
    const navigation = useNavigation()
    const isLoading = navigation.state === 'loading'

    //saat loading, tampilkan pilihan bru dari URL tujuan
    const pendingParams = isLoading
        ? new URLSearchParams(navigation.location.search)
        : null
    
    const getValue = (name, current) =>
        pendingParams ? (pendingParams.get(name) ?? '') : (current?.id ?? '')

    function handleChange(name, value) {
        const params = new URLSearchParams(searchParams)

        if(value) params.set(name, value)
        else params.delete(name)

        //induk berubah, maka pilihan anak harus dihapus
        if (name === 'category') {
            params.delete('subcategory')
            params.delete('brand')
        }
        if(name === 'subcategory') params.delete('brand')

        setSearchParams(params)
    }

    return (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FilterSelect
                label="Main Category"
                name="category"
                value={getValue('category', selected.category)}
                options={categories}
                disabled={isLoading}
                onChange={handleChange}
            />
            <FilterSelect
                label="Sub-Category"
                name="subcategory"
                value={getValue('subcategory', selected.subCategory)}
                options={subCategories}
                disabled={isLoading || !selected.category}
                onChange={handleChange}
            />
            <FilterSelect
                label="Brand"
                name="brand"
                value={getValue('brand', selected.brand)}
                options={brands}
                disabled={isLoading || !selected.subCategory}
                onChange={handleChange}
            />
            <button
                type="button"
                onClick={() => setSearchParams({})}
                className="self-end rounded-xl bg-accent p-2 font-medium text-white hover:bg-accent/90 hover:"
            >
                Reset Filter
            </button>
        </div>
    )
}