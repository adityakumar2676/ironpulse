import Hero from "../components/Hero";
import Header from "../components/Header";
import Programs from "../components/Programs";
import Trainers from "../components/Trainers";
import Pricings from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
    return (
        <div>
            <Header />
            <Hero />
            <Programs />
            <Trainers />
            <Pricings />
            <Testimonials />
            <Contact />
            <Footer />
        </div>
    );
}
export default Home;
