import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'

import App from './components/App.jsx'
import GenerateApp from './components/GenerateApp.jsx'
import ErrorPage from './components/ErrorPage.jsx'

const router = createBrowserRouter([{
  path: '/',
  element: <App />,
  errorElement: <ErrorPage />
},
{
  path: '/generate',
  element: <GenerateApp />,
  errorElement: <ErrorPage />
},
{
  path: '*',
  element: <ErrorPage />

}
])

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
