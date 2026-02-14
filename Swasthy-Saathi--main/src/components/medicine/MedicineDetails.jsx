import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import SideEffects from './SideEffects';

const MedicineDetails = ({ medicine, onClose }) => {
    if (!medicine) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideIn">
                {/* Header */}
                <div className="bg-primary p-6 text-white rounded-t-3xl">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold">{medicine.name}</h2>
                            {medicine.generic && (
                                <p className="text-sm opacity-80 mt-1">Generic: {medicine.generic}</p>
                            )}
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition"
                        >
                            <XMarkIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    {/* Uses */}
                    {medicine.uses && (
                        <div>
                            <h3 className="font-semibold mb-2">What it's used for</h3>
                            <div className="flex flex-wrap gap-2">
                                {(Array.isArray(medicine.uses) ? medicine.uses : [medicine.uses]).map((use, i) => (
                                    <span key={i} className="px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-full text-sm">
                                        {use}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Dosage */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {medicine.dosage && (
                            <div className="p-4 bg-background rounded-xl">
                                <p className="text-sm text-text-secondary">Dosage</p>
                                <p className="font-medium mt-1">{medicine.dosage}</p>
                            </div>
                        )}
                        {medicine.frequency && (
                            <div className="p-4 bg-background rounded-xl">
                                <p className="text-sm text-text-secondary">Frequency</p>
                                <p className="font-medium mt-1">{medicine.frequency}</p>
                            </div>
                        )}
                        {medicine.duration && (
                            <div className="p-4 bg-background rounded-xl">
                                <p className="text-sm text-text-secondary">Duration</p>
                                <p className="font-medium mt-1">{medicine.duration}</p>
                            </div>
                        )}
                        {medicine.maxDaily && (
                            <div className="p-4 bg-background rounded-xl">
                                <p className="text-sm text-text-secondary">Max Daily Dose</p>
                                <p className="font-medium mt-1">{medicine.maxDaily}</p>
                            </div>
                        )}
                    </div>

                    {/* Side Effects */}
                    {medicine.sideEffects && (
                        <SideEffects effects={medicine.sideEffects} />
                    )}

                    {/* Warnings */}
                    {medicine.warnings && (
                        <div className="bg-warning bg-opacity-10 border border-warning rounded-2xl p-4">
                            <h3 className="font-semibold text-warning mb-2">⚠️ Warnings</h3>
                            <ul className="space-y-1">
                                {medicine.warnings.map((warning, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm">
                                        <span className="text-warning mt-0.5">•</span>
                                        <span>{warning}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Storage */}
                    {medicine.storage && (
                        <div className="p-4 bg-background rounded-xl">
                            <p className="text-sm text-text-secondary">Storage</p>
                            <p className="font-medium mt-1">📦 {medicine.storage}</p>
                        </div>
                    )}

                    {/* Disclaimer */}
                    <div className="p-4 bg-primary bg-opacity-5 rounded-xl">
                        <p className="text-xs text-text-secondary">
                            ℹ️ This information is for educational purposes only. Always consult your doctor
                            or pharmacist before taking any medication.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MedicineDetails;
