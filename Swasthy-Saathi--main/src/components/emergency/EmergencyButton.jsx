import React, { useState } from 'react';
import EmergencyModal from './EmergencyModal';
import { ShieldExclamationIcon } from '@heroicons/react/24/solid';

const EmergencyButton = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 bg-danger text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform animate-pulse z-40"
      >
        <ShieldExclamationIcon className="w-8 h-8" />
      </button>
      
      <EmergencyModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
      />
    </>
  );
};

export default EmergencyButton;
