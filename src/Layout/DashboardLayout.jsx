import DashboardNavbar from '@/components/DashboardNavbar/DashboardNavbar';
import DashboardSidebar from '@/components/DashboardSidebar/DashboardSidebar';
import Navbar from '@/components/Navbar/Navbar';
import React from 'react';
import { Outlet } from 'react-router';

const DashboardLayout = () => {
    return (
        <div className='flex flex-row'>
            <DashboardSidebar />
            <div className='flex flex-1 flex-col'>
                <DashboardNavbar />
                <Outlet />
            </div>
        </div>
    );
};

export default DashboardLayout;