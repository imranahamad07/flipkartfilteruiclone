import { createBrowserRouter } from "react-router-dom";

import MainLayout from "./Layouts/MainLayout";
import Notfound from "./pages/notfound";
import Homepage from "./pages/Homepage";

export const router = createBrowserRouter([
    {
        path: '*',
        element: <Notfound />
    },

    {
        path: '/',
        element: <MainLayout/>,

        children:[
            {
                index:true,
                element:<Homepage/>
            }
        ]
    }
])
