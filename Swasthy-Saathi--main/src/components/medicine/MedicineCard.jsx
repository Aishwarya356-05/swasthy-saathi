import React from 'react';
import { ClockIcon, TrashIcon } from '@heroicons/react/24/outline';

const MedicineCard = ({ medicine, onRemove, onViewDetails }) => {
    return (
        <div className="bg-card rounded-2xl p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <h3 className="text-xl font-semibold text-primary">{medicine.name}</h3>
                    {medicine.purpose && (
                        <p className="text-sm text-text-secondary mt-1">{medicine.purpose}</p>
                    )}

                    <div className="grid grid-cols-2 gap-3 mt-4">
                        <div>
                            <p className="text-xs text-text-secondary">Dosage</p>
                            <p className="font-medium text-sm">{medicine.dosage || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary">Frequency</p>
                            <p className="font-medium text-sm">{medicine.frequency || 'N/A'}</p>
                        </div>
                        {medicine.duration && (
                            <div>
                                <p className="text-xs text-text-secondary">Duration</p>
                                <p className="font-medium text-sm">{medicine.duration}</p>
                            </div>
                        )}
                        {medicine.instructions && (
                            <div>
                                <p className="text-xs text-text-secondary">Instructions</p>
                                <p className="font-medium text-sm">{medicine.instructions}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-2 ml-4">
                    {onViewDetails && (
                        <button
                            onClick={() => onViewDetails(medicine)}
                            className="text-sm text-primary hover:underline"
                        >
                            Details
                        </button>
                    )}
                    {onRemove && (
                        <button
                            onClick={() => onRemove(medicine.id)}
                            className="p-2 text-danger hover:bg-danger hover:bg-opacity-10 rounded-full transition"
                        >
                            <TrashIcon className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Reminder indicator */}
            {medicine.reminders && medicine.reminders.length > 0 && (
                <div className="mt-4 flex items-center gap-2 text-sm text-text-secondary">
                    <ClockIcon className="w-4 h-4" />
                    <span>{medicine.reminders.length} reminder(s) set</span>
                </div>
            )}
        </div>
    );
};

export default MedicineCard;
