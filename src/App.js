import { lazy, Suspense } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.css";
import Preloader from "./layout/Preloader";

const Home = lazy(() => import("./ui/Home"));
const Contact = lazy(() => import("./ui/Contact"));
const Shop = lazy(() => import("./ui/Shop"));
const About = lazy(() => import("./ui/About"));
const Service = lazy(() => import("./ui/Service"));
const User = lazy(() => import("./ui/User.js"));
const NoPage = lazy(() => import("./layout/NoPage"));

function App() {
  return (
    <>
      <Router>
        <Suspense fallback={<Preloader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Service />} />
            <Route path="shop" element={<Shop />} />
            <Route path="contact" element={<Contact />} />
            <Route path="user" element={<User />} />

            <Route path="*" element={<NoPage />} />
          </Routes>
        </Suspense>
      </Router>
    </>
  );
}

export default App;
