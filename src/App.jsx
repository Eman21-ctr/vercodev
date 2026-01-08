import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Problem from './components/sections/Problem';
import Solution from './components/sections/Solution';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import Pricing from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import CTA from './components/sections/CTA';
import Footer from './components/layout/Footer';
import ConsultationForm from './components/forms/ConsultationForm';

function App() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main>
                <Hero />
                <Problem />
                <Solution />
                <Services />
                <Portfolio />
                <Pricing />
                <Testimonials />
                <FAQ />
                <ConsultationForm />
                <CTA />
            </main>
            <Footer />
        </div>
    );
}

export default App;
