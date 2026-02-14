import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    HomeIcon,
    CameraIcon,
    HeartIcon,
    DocumentTextIcon,
    ShieldExclamationIcon,
    UserIcon,
    BeakerIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen, onClose }) => {
    const location = useLocation();

    const menuItems = [
        { name: 'Home', path: '/', icon: HomeIcon },
        { name: 'Prescription Scanner', path: '/scan', icon: CameraIcon },
        { name: 'My Medicines', path: '/medicines', icon: BeakerIcon },
        { name: 'Mood Tracker', path: '/mood', icon: HeartIcon },
        { name: 'Medical Reports', path: '/reports', icon: DocumentTextIcon },
        { name: 'Emergency', path: '/emergency', icon: ShieldExclamationIcon },
        { name: 'Profile', path: '/profile', icon: UserIcon }
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-full w-72 bg-card z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:translate-x-0 lg:static lg:z-auto`}
            >
                <div className="p-6">
                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-8">
                        <span className="text-3xl">🏥</span>
                        <div>
                            <h2 className="text-lg font-bold">Swasthy Saathi</h2>
                            <p className="text-xs text-text-secondary">AI Health Companion</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-1">
                        {menuItems.map(item => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${isActive(item.path)
                                        ? 'bg-primary text-white'
                                        : 'text-text-secondary hover:text-text hover:bg-background'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                <span className="font-medium">{item.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-text-secondary text-center">
                        ⚠️ Not a substitute for medical advice
                    </p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
