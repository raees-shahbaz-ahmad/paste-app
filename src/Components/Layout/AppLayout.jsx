import React from 'react'
import Navbar from '../UI/Navbar'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    )
}

export default AppLayout