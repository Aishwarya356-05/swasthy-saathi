import React from 'react';
import { XMarkIcon, PhoneIcon } from '@heroicons/react/24/outline';

const EmergencyModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const emergencyContacts = [
    { country: 'India', number: '108', type: 'Ambulance' },
    { country: 'India', number: '100', type: 'Police' },
    { country: 'India', number: '101', type: 'Fire' },
    { country: 'India', number: '988', type: 'Suicide Helpline' },
    { country: 'US', number: '911', type: 'Emergency' },
    { country: 'US', number: '988', type: 'Suicide Crisis' }
  ];

  const firstAidGuides = [
    { situation: 'Chest Pain', action: 'Sit down, loosen clothing, call ambulance immediately' },
    { situation: 'Bleeding', action: 'Apply pressure with clean cloth, elevate if possible' },
    { situation: 'Choking', action: 'Perform Heimlich maneuver, call for help' },
    { situation: 'Burn', action: 'Cool under running water for 10-15 minutes, cover with sterile cloth' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-danger p-6 text-white sticky top-0">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">🚨 Emergency</h2>
              <p className="opacity-90">Immediate assistance available</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Emergency Numbers */}
          <div>
            <h3 className="text-lg font-semibold mb-4">📞 Emergency Contacts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {emergencyContacts.map((contact, index) => (
                <a
                  key={index}
                  href={`tel:${contact.number}`}
                  className="flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-opacity-80 transition"
                >
                  <div className="w-12 h-12 bg-danger rounded-full flex items-center justify-center">
                    <PhoneIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{contact.number}</p>
                    <p className="text-sm text-text-secondary">{contact.type} - {contact.country}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* First Aid Guide */}
          <div>
            <h3 className="text-lg font-semibold mb-4">🆘 First Aid Guide</h3>
            <div className="space-y-3">
              {firstAidGuides.map((guide, index) => (
                <div key={index} className="p-4 bg-background rounded-2xl">
                  <p className="font-semibold text-danger">{guide.situation}</p>
                  <p className="text-sm text-text-secondary mt-1">{guide.action}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Instructions */}
          <div className="bg-warning bg-opacity-10 p-4 rounded-xl">
            <p className="font-semibold text-warning mb-2">⚠️ Important</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary">
              <li>Stay calm and call emergency services immediately</li>
              <li>Don't drive yourself to the hospital - wait for ambulance</li>
              <li>If alone, unlock the door for emergency responders</li>
              <li>Keep medical information ready if possible</li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-primary text-white rounded-2xl hover:bg-opacity-90">
              Share Location
            </button>
            <button className="p-4 bg-card text-text rounded-2xl border border-gray-300 dark:border-gray-600">
              Medical ID
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyModal;
