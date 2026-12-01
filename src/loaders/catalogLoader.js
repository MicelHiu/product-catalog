import data from '../data/catalog.json'

export async function catalogLoader({ request }) {
    //1. simulasi jeda fetching data
    await new Promise((resolve) => setTimeout(resolve, 300))

    //2. baca filter dari URL
    const params = new URL(request.url).searchParams

    //3. tentukan pilihan dan isi dropdown secara berjenjang
    const category = data.categories.find((c) => c.id === params.get('category'))
    const subCategories = data.subCategories.filter((s) => s.categoryId === category?.id)
    const subCategory = subCategories.find((s) => s.id === params.get('subcategory'))
    const brands = data.brands.filter((b) => b.subCategoryId === subCategory?.id)
    const brand = data.brands.find((b) => b.id === params.get('brand'))

    //4. filter produk: product > brand > subCategory > category
    const products = data.products.filter((product) => {
        const productBrand = data.brands.find((b) => b.id === product.brandId)
        const productSub = data.subCategories.find((s) => s.id === productBrand.subCategoryId)

        return (
            (!category || productSub.categoryId === category.id) && (!subCategory || productSub.id === subCategory.id) && (!brand || productBrand.id === brand.id)
        )
    })

    return {
        categories: data.categories,
        subCategories,
        brands,
        products,
        selected: { category, subCategory, brand },
    }
}