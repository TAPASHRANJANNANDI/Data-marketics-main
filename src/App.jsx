import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Services from './pages/Services';
import DemandGeneration from './pages/DemandGeneration';
import ExhibitorsData from './pages/ExhibitorsData';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Sitemap from './pages/Sitemap';
import DataEnrichment from './pages/DataEnrichment';
import AppointmentSetting from './pages/AppointmentSetting';
import IntentData from './pages/IntentData';
import B2BLeadGeneration from './pages/B2BLeadGeneration';
import ThankYou from './pages/ThankYou';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';

import ScrollToTop from './components/ScrollToTop';
import SocialImage from './seo/SocialImage';
import DefaultRobots from './seo/DefaultRobots';
import ChatBot from './pages/ChatBot';
import LeadPopup from './components/LeadPopup';

import FinanceIndustry from './pages/industries/FinanceIndustry';
import ManufacturingIndustry from './pages/industries/ManufacturingIndustry';
import SaaSIndustry from './pages/industries/SaaSIndustry';
import HealthcareIndustry from './pages/industries/HealthcareIndustry';
import TechnologyIndustry from './pages/industries/TechnologyIndustry';
import TechnographicData from './pages/TechnographicData';

function App() {
    return (
        <>
            <Layout>
                <ScrollToTop />
                <DefaultRobots />
                <SocialImage />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about-us" element={<About />} />
                    <Route path="/about" element={<Navigate to="/about-us" replace />} />
                    <Route path="/features" element={<Features />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/b2b-demand-generation" element={<DemandGeneration />} />
                    <Route path="/demand-generation" element={<Navigate to="/b2b-demand-generation" replace />} />
                    <Route path="/exhibitors-data" element={<ExhibitorsData />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/thank-you" element={<ThankYou />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/sitemap" element={<Sitemap />} />
                    {/* Service sub-pages */}
                    <Route path="/best-data-enrichment-services-and-agencies" element={<DataEnrichment />} />
                    <Route path="/data-enrichment" element={<Navigate to="/best-data-enrichment-services-and-agencies/" replace />} />
                    <Route path="/appointment-setting" element={<AppointmentSetting />} />
                    <Route path="/intent-data" element={<IntentData />} />
                    <Route path="/lead-generation-services" element={<B2BLeadGeneration />} />
                    <Route path="/b2b-lead-generation" element={<Navigate to="/lead-generation-services/" replace />} />

                    {/* Blog */}
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />

                    {/* Industry Pages */}
                    <Route path="/industries/finance" element={<FinanceIndustry />} />
                    <Route path="/industries/manufacturing" element={<ManufacturingIndustry />} />
                    <Route path="/industries/saas" element={<SaaSIndustry />} />
                    <Route path="/industries/healthcare" element={<HealthcareIndustry />} />
                    <Route path="/industries/technology" element={<TechnologyIndustry />} />
                    <Route path="/technographic-data" element={<TechnographicData />} />
                    
                    {/* Unknown URLs: a real 404 page, not a silent fall-through to
                        the homepage. The web server serves dist/404.html with an
                        HTTP 404 status for these paths. */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Layout>
            {/* Rendered outside <Layout> so the chatbot's z-index isn't trapped
                inside the framer-motion stacking context that wraps <main>. */}
            <ChatBot />
            <LeadPopup />
        </>
    );
}

export default App;

