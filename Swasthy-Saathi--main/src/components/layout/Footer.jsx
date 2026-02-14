import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-card border-t border-gray-200 dark:border-gray-700 mt-12">
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-2xl">🏥</span>
                            <h3 className="text-lg font-bold">Swasthy Saathi</h3>
                        </div>
                        <p className="text-sm text-text-secondary">
                            Your AI-powered health companion. Scan prescriptions, track mood,
                            analyze reports, and get instant health support.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-3">Quick Links</h4>
                        <div className="space-y-2">
                            <Link to="/scan" className="block text-sm text-text-secondary hover:text-primary transition">
                                Prescription Scanner
                            </Link>
                            <Link to="/mood" className="block text-sm text-text-secondary hover:text-primary transition">
                                Mood Tracker
                            </Link>
                            <Link to="/reports" className="block text-sm text-text-secondary hover:text-primary transition">
                                Medical Reports
                            </Link>
                            <Link to="/emergency" className="block text-sm text-text-secondary hover:text-primary transition">
                                Emergency Help
                            </Link>
                        </div>
                    </div>

                    {/* Emergency */}
                    <div>
                        <h4 className="font-semibold mb-3">Emergency Numbers</h4>
                        <div className="space-y-2 text-sm text-text-secondary">
                            <p>🇮🇳 India Ambulance: <strong>108</strong></p>
                            <p>🇺🇸 US Emergency: <strong>911</strong></p>
                            <p>🆘 Suicide Helpline: <strong>988</strong></p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-6 text-center">
                    <p className="text-xs text-text-secondary">
                        ⚠️ This app is for informational purposes only and is not a substitute for professional medical advice.
                    </p>
                    <p className="text-xs text-text-secondary mt-2">
                        © 2026 Swasthy Saathi. Made with ❤️ for everyone's health.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
