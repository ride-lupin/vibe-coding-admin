import { createElement } from 'react'
import { createBrowserRouter, redirect } from 'react-router-dom'
import { PageLayout } from '@/components/PageLayout/PageLayout'
import { LoginPage } from '@/app/auth/login-page'
import { useAuthStore } from '@/store'

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
} as const

const getToken = () => useAuthStore.getState().token

function authLoader() {
  if (!getToken()) return redirect(ROUTES.LOGIN)
  return null
}

function guestLoader() {
  if (getToken()) return redirect(ROUTES.HOME)
  return null
}

export const router = createBrowserRouter([
  {
    element: createElement(PageLayout, null),
    loader: authLoader,
    children: [
      {
        path: ROUTES.HOME,
        element: createElement('div', null, 'RideNow Admin'),
      },
    ],
  },
  {
    path: ROUTES.LOGIN,
    loader: guestLoader,
    element: createElement(LoginPage, null),
  },
])
