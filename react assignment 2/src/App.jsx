import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";

function App() {

    return (
        <>
            <Navbar />
            <Hero />
            <Features />
            <About />
            <Services />
            <Footer />
        </>
    );
}

export default App;