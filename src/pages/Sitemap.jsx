import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { pageSchema } from '../data/schema';

const Sitemap = () => {
    const links = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about-us' },
        { name: 'Features', path: '/features' },
        { name: 'Services', path: '/services/' },
        { name: 'Demand Generation', path: '/b2b-demand-generation' },
        { name: 'Exhibitors Data', path: '/exhibitors-data' },
        { name: 'Contact Us', path: '/contact' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
    ];

    return (
        <>
            <Helmet>
                <title>HTML Sitemap | Data Marketics</title>
                <meta name="description" content="Browse the Data Marketics website sitemap to find our services, industry solutions, resources, blog articles and other important website pages." />
                <meta name="keywords" content="Data Marketics sitemap, HTML sitemap, website sitemap" />
                <link rel="canonical" href="https://datamarketics.com/sitemap" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="HTML Sitemap | Data Marketics" />
                <meta property="og:description" content="Browse the Data Marketics website sitemap to find our services, industry solutions, resources, blog articles and other important website pages." />
                <meta property="og:url" content="https://datamarketics.com/sitemap" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="HTML Sitemap | Data Marketics" />
                <meta name="twitter:description" content="Browse the Data Marketics website sitemap to find our services, industry solutions, resources, blog articles and other important website pages." />
                <script type="application/ld+json">{pageSchema('/sitemap')}</script>
            </Helmet>
            <div className="testimonial-page sp">
            <div className="container">
                <div className="row">
                    <div className="col-lg-7 m-auto text-center">
                        <div className="common-main-headding">
                            <h1>Site Map</h1>
                        </div>
                    </div>
                </div>
                <div className="space60"></div>
                <div className="row">
                    <div className="col-lg-8 m-auto">
                        <div className="sitemap-list mt-4">
                            <ul className="list-unstyled">
                                {links.map((link, index) => (
                                    <li key={index} className="mb-3">
                                        <Link to={link.path} className="h5 text-dark text-decoration-none">
                                            <i className="fa-solid fa-arrow-right-long me-2"></i> {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="space60"></div>
            </div>
        </div>
        </>
    );
};

export default Sitemap;
