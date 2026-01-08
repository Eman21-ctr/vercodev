import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 py-12">
            <div className="section-container">
                <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-gray-800 pb-16">
                    <div className="col-span-1 md:col-span-1">
                        <div className="mb-6">
                            <img src="/assets/logo.png" alt="Verco.dev Logo" className="h-10 w-auto brightness-0 invert" />
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Solusi digital terjangkau dan berkualitas tinggi khusus untuk pemberdayaan UMKM di seluruh Indonesia.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">Layanan</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Custom Development</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">SaaS Ready-to-Use</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Konsultasi Digital</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Mobile App Dev</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">Resources</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Blog & Update</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Case Studies</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Dokumentasi</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">FAQ</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">Tentang Kami</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Kisah Kami</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Portfolio</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Karir</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Kontak</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
                    <p>© 2025 VERCO.DEV. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
