import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import OptionMenu from "../Components/OptionMenu";
import Sidevar from "../Components/Sidevar";

export default function MainLayout() {
    return <>

        <Navbar />
        <OptionMenu />

        <div className="flex ">
            <Sidevar />
            <Outlet />
        </div>

    </>
}