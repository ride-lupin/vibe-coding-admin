import { createElement } from 'react'
import { createBrowserRouter } from 'react-router-dom'

export const ROUTES = {
  HOME: '/',
} as const

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: createElement('div', null, 'RideNow Admin'),
  },
])
