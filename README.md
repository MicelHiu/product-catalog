# Product Catalog

A product catalog page with cascading dropdown filters (Main Category → Sub-Category → Brand). The filter state is stored in the URL.

## URL 
https://catalog-eight-iota.vercel.app/

## Web Visuals
![menu](public/images/all%20products.png)
![first-filter](public/images/filter%20one.png)
![filter](public/images/filter%20visuals.png)

## Tech Stack

- React 19 and Vite
- React Router DOM 7 (Data API: `createBrowserRouter` and `loader`)
- Tailwind CSS 4
- No external state management or form libraries
- deployment: Vercel

## Folder Structure

```text
src/
├── components/
│   ├── Breadcrumb.jsx    # breadcrumb navigation
│   └── FilterBar.jsx     # three dropdowns and the Reset Filter button
├── data/catalog.json     # dummy data
├── loaders/catalogLoader.js
├── pages/CatalogPages.jsx
├── index.css             # Tailwind import and color theme
└── main.jsx              # router configuration
```

## Approach

1. **URL as the source of truth.** Selected filters are stored as search params, for example `/?category=C1&subcategory=S1&brand=B1`. Filters survive a browser refresh without any extra state.
2. **Data processing in the `loader`.** `catalogLoader` simulates a 300 ms fetch delay, reads the search params, determines the options for each dropdown, and filters the products.
3. **Cascading validation.** A sub-category is accepted only if it belongs to the selected category, and a brand only if it belongs to the selected sub-category. Mismatched URL values are ignored.
4. **Cascading dropdowns.** Sub-Category and Brand stay disabled until their parent is selected. When a parent changes, its child params are removed from the URL.
5. **Loading state.** Using `useNavigation`, the dropdowns show the pending selection and are disabled while the loader runs.
6. **Breadcrumb and product list.** Both are rendered from the loader data, so they always match the filters. Each breadcrumb level can be clicked to go back to that filter.
7. **Reset Filter.** Clears the search params so all products are shown again.
