import React, { useEffect } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'

export const AuthLayout = () => {
  const token = localStorage.getItem('ACCESS_TOKEN')
  if (token) {
    return <Navigate to="/" />
  }
  return (
    <Outlet />
  )
}
