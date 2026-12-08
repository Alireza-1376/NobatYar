import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Footer from "./Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

export default Home;