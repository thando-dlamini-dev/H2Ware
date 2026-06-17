import HeroSection from "../components/HeroSection.tsx";
import BestSellers from "../components/BestSellers.tsx"
import Features from "../components/Features.tsx"
import Footer from "../components/Footer.tsx"
import Reviews from "../components/Reviews.tsx"

const LandingPage = () => {
    return (
        <main className='overflow-hidden'>
            <HeroSection/>
            <BestSellers/>
            <Reviews/>
            <Features/>
            {/* Social Proof */}
            {/* Ingredients */}
            {/* Benefits */}
            {/* How It Works */}
            {/* Product Showcase */}
            {/* Testimonials */}
            {/* Why Us */}
            {/* Our Story */}
            {/* FAQ */}
            {/* Newsletter */}
            <Footer/>
        </main>
    )
}

export default LandingPage;