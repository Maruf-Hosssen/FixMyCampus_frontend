import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../modules/authentication/Login";
import Register from "../modules/Authentication/Register";
import StaffManagementPage from "../modules/Admin/StaffManagement";
import StudentManagement from "../modules/Admin/StudentManagement";



const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                Component: StaffManagementPage,
                path: "/users/create-staff"
            },
            {
                Component: StudentManagement,
                path: "/users/create-student"
            }
        ]
    },
    {
        Component: Login,
        path: "/users/auth/login",
    },
    {
        Component: Register,
        path: "/users/auth/register",
    },
])

export default router;