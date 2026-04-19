import Navbar from '@/components/Navbar/Navbar';
import React from 'react';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <>
        <Navbar />
        <Outlet />
        </>
    );
};

export default Root;