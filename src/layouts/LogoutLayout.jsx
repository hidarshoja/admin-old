import React, { useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const LogoutLayout = () => {
    const navigate =useNavigate()
    
    useEffect(() => {
    localStorage.removeItem('ACCESS_TOKEN')
      navigate('/login')
    }, [])
   
  return (
    <></>
  )
}

export default LogoutLayout