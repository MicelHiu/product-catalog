import { useNavigation, useSearchParams } from "react-router-dom";

function FilterSelect({ label, name, value, options, disabled, onChange }) {
    return (
        <label className="flex flex-col gap-1 text-sm font-medium">
            {label}
            <select 
                name={name}
                value={value}
                disabled={disabled}
                onChange={(even) => onChange(name, event.target.value)}
                className="rounded border border-gray-300 bg-white p-2 disabled:cursor-not-allowed disabled:bg-gray-100"
            >
                <option value="">Pilih {label}</option>
                {options.map((option) => (
                    <option key={option.id} value={option.id}>
                        {option.name}
                    </option>
                ))}
            </select>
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
        pendingParams ? (pendingParams.gget(name) ?? '') : (current?.id ?? '')

    function handleChange(name, value) {
        const params = new URLSearchParams(searchParams)

        if(value) params.set(name, value)
        else params.delete(name)

        //induk berubah, maka pilihan anak harus dihapus
        if (name === 'category') {
            params.delete('subcatory')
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
                className="self-end rounded bg-blue-600 p-2 font-medium text-white hover:bg-blue-700"
            >
                Reset Filter
            </button>
        </div>
    )
}