import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import CataglogPage from './pages/CatalogPages.jsx'
import { catalogLoader } from './loaders/catalogLoader.js'

const router = createBrowserRouter([
  {
    path: '/',
    element: <CataglogPage />,
    loader: catalogLoader,
    hydrateFallbackElement: <p className='p-8'>Loading...</p>,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
