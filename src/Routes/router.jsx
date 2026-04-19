import CreateOrganizationAccount from "@/components/CreateOrganizationAccount/CreateOrganizationAccount";
import CreatePersonalAccount from "@/components/CreatePersonalAccount/CreatePersonalAccount";
import ForgotPassword from "@/components/ForgotPassword/ForgotPassword";
import Home from "@/components/Home/Home";
import Root from "@/Layout/Root";
import Login from "@/components/Login/Login";
import NewPassword from "@/components/NewPassword/NewPassword";
import OTPVerification from "@/components/OTPVerification/OTPVerification";
import React from "react";
import { createBrowserRouter } from "react-router";
import AuthLayout from "@/Layout/AuthLayout";
import Dashboard from "@/components/Dashboard/Dashboard";
import DashboardLayout from "@/Layout/DashboardLayout";
import Profile from "@/components/Profile/Profile";
import Connections from "@/components/Profile/Connections";
import Projects from "@/components/Projects/Projects";
import Tasks from "@/components/Tasks/Tasks";
import Teams from "@/components/Teams/Teams";
import Messages from "@/components/Messages/Messages";
import Settings from "@/components/Settings/Settings";
import Notifications from "@/components/Notifications/Notifications";
import PrivateRoutes from "./PrivateRoutes";
import AllUserTable from "@/components/AllUserTable/AllUserTable";
import AllCompaniesTable from "@/components/AllCompanyTable/AllCompaniesTable";
import CompaniesTable from "@/components/CompaniesTable/CompaniesTable";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
        {
            index: true,
            Component: Home,
        }
    ]
  },
  {
    path: "/",
    Component: AuthLayout,
     children: [
        {
            path: "/auth/login",
            Component: Login
        },
        {
            path: "/auth/register/personal",
            Component: CreatePersonalAccount,
        },
        {
            path: "/auth/register/organization",
            Component: CreateOrganizationAccount,
        },
        {
            path: "/auth/forgot-password",
            Component: ForgotPassword
        },
        {
            path: "/auth/forgot-password/otp-verify",
            Component: OTPVerification
        },
        {
            path: "/auth/new-password",
            Component: NewPassword
        }
    ]
  }, {
    path: "/",
    element:
    <PrivateRoutes>
        <DashboardLayout></DashboardLayout>
    </PrivateRoutes>,
    children: [
        {
            path: "dashboard",
            Component: Dashboard
        },
        {
            path: "projects",
            Component: Projects
        },
        {
            path: "tasks",
            Component: Tasks
        },
        {
            path: "teams",
            Component: Teams
        },
        {
            path: "messages",
            Component: Messages
        },
        {
            path: "notifications",
            Component: Notifications
        },
        {
            path: "profile",
            Component: Profile,
            children: [
                {
                    index: true,
                    Component: () => <div className="p-4">Select a profile option</div>
                },
                {
                    path: "connections",
                    Component: Connections
                },
                {
                    path: "projects",
                    Component: () => <div className="p-4">Projects</div>
                }
            ]
        },
        {
            path: "settings",
            Component: Settings
        },
        {
            path:"all-user",
            Component: AllUserTable
        },
        {
            path:"all-companies",
            Component:AllCompaniesTable
        },
        {
            path:"companies",
            Component:CompaniesTable
        }
    ]
  }
]);

export default router;