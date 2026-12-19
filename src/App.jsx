import Navbar from "./CommonLayout/navbar";
import { Outlet } from "react-router-dom";
import Footer from "./CommonLayout/footer";




function App() {
    return (
        <div className="min-h-screen bg-base-100">
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default App; 