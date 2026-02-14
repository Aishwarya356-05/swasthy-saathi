import React, { useState, useRef } from 'react';
import Webcam from 'react-webcam';
import { CameraIcon, PhotoIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import { useMedicine } from '../../context/MedicineContext';
import { analyzePrescription } from '../../services/geminiApi';

const MedicineScanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedImage, setScannedImage] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const webcamRef = useRef(null);
  const fileInputRef = useRef(null);
  const { addMedicine } = useMedicine();

  // Capture from webcam
  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setScannedImage(imageSrc);
    analyzeWithGemini(imageSrc);
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Image too large. Maximum 10MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setScannedImage(reader.result);
        analyzeWithGemini(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // ─── Real Gemini AI Analysis ───
  const analyzeWithGemini = async (imageData) => {
    setIsAnalyzing(true);
    setScanResult(null);
    setError(null);

    toast.info('🔍 Analyzing prescription with AI...');

    try {
      const result = await analyzePrescription(imageData);

      if (result && result.medicines && result.medicines.length > 0) {
        setScanResult(result);
        toast.success(`Found ${result.medicines.length} medicine(s) in your prescription!`);
      } else {
        // API returned but couldn't extract medicines
        setError('Could not identify medicines in this image. Please ensure the prescription text is clear and readable.');
        toast.warning('Could not identify medicines. Try a clearer image.');
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError('Analysis failed. Please check your internet connection and try again.');
      toast.error('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Add medicine to my list
  const handleAddMedicine = (medicine) => {
    addMedicine({
      ...medicine,
      id: Date.now(),
      reminders: []
    });
    toast.success(`${medicine.name} added to your medicines!`);
  };

  // Add all medicines
  const handleAddAll = () => {
    scanResult.medicines.forEach(medicine => {
      addMedicine({
        ...medicine,
        id: Date.now() + Math.random(),
        reminders: []
      });
    });
    toast.success('All medicines added to your list!');
  };

  // Reset scanner
  const resetScan = () => {
    setScannedImage(null);
    setScanResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-background pt-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Prescription Scanner</h1>

        {!scannedImage ? (
          // Scanner Mode
          <div className="space-y-6">
            <div className="glass p-6">
              <h2 className="text-xl font-semibold mb-4">Scan Prescription</h2>

              {/* Webcam Section */}
              {isScanning ? (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden">
                    <Webcam
                      ref={webcamRef}
                      screenshotFormat="image/jpeg"
                      className="w-full"
                    />
                  </div>
                  <div className="flex gap-4">
                    <button
                      onClick={capture}
                      className="flex-1 bg-primary text-white py-3 rounded-full hover:bg-opacity-90"
                    >
                      Capture Photo
                    </button>
                    <button
                      onClick={() => setIsScanning(false)}
                      className="flex-1 bg-gray-200 dark:bg-gray-700 text-text py-3 rounded-full"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setIsScanning(true)}
                    className="p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-primary transition group"
                  >
                    <CameraIcon className="w-12 h-12 mx-auto mb-4 text-text-secondary group-hover:text-primary" />
                    <p className="text-lg font-medium">Use Camera</p>
                    <p className="text-sm text-text-secondary">Take photo of prescription</p>
                  </button>

                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-primary transition group"
                  >
                    <PhotoIcon className="w-12 h-12 mx-auto mb-4 text-text-secondary group-hover:text-primary" />
                    <p className="text-lg font-medium">Upload Image</p>
                    <p className="text-sm text-text-secondary">Choose from gallery</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </button>
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="glass p-6">
              <h3 className="font-semibold mb-2">Tips for best results:</h3>
              <ul className="list-disc list-inside space-y-1 text-text-secondary">
                <li>Ensure good lighting</li>
                <li>Hold camera steady</li>
                <li>Make sure text is clear and readable</li>
                <li>Include entire prescription in frame</li>
              </ul>
            </div>
          </div>
        ) : (
          // Results Mode
          <div className="space-y-6">
            {/* Preview */}
            <div className="glass p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Scanned Prescription</h2>
                <button
                  onClick={resetScan}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>
              <img src={scannedImage} alt="Prescription" className="max-h-64 rounded-lg mx-auto" />
            </div>

            {/* Analysis */}
            {isAnalyzing ? (
              <div className="glass p-12 text-center">
                <div className="wave-animation text-primary justify-center mb-4">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <p className="text-text-secondary">AI is analyzing your prescription...</p>
                <p className="text-sm text-text-secondary mt-1">This may take a few moments</p>
              </div>
            ) : error ? (
              // Error state
              <div className="glass p-8 text-center">
                <p className="text-danger text-lg mb-4">⚠️ {error}</p>
                <button
                  onClick={() => analyzeWithGemini(scannedImage)}
                  className="bg-primary text-white px-6 py-3 rounded-full hover:bg-opacity-90 mr-4"
                >
                  Try Again
                </button>
                <button
                  onClick={resetScan}
                  className="bg-gray-200 dark:bg-gray-700 text-text px-6 py-3 rounded-full"
                >
                  Upload Different Image
                </button>
              </div>
            ) : scanResult && (
              <>
                {/* Doctor Info */}
                <div className="glass p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      {scanResult.doctor && (
                        <h3 className="text-lg font-semibold">{scanResult.doctor}</h3>
                      )}
                      {scanResult.clinic && (
                        <p className="text-text-secondary">{scanResult.clinic}</p>
                      )}
                      {scanResult.date && (
                        <p className="text-sm text-text-secondary mt-1">Date: {scanResult.date}</p>
                      )}
                    </div>
                    <button
                      onClick={handleAddAll}
                      className="bg-primary text-white px-6 py-2 rounded-full text-sm hover:bg-opacity-90"
                    >
                      Add All
                    </button>
                  </div>
                </div>

                {/* Medicines List */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    Medicines Found ({scanResult.medicines.length})
                  </h3>
                  {scanResult.medicines.map((medicine, index) => (
                    <div key={index} className="glass p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="text-xl font-semibold text-primary">{medicine.name}</h4>
                          {medicine.purpose && (
                            <p className="text-text-secondary mt-1">{medicine.purpose}</p>
                          )}

                          <div className="grid grid-cols-2 gap-4 mt-4">
                            {medicine.dosage && (
                              <div>
                                <p className="text-sm text-text-secondary">Dosage</p>
                                <p className="font-medium">{medicine.dosage}</p>
                              </div>
                            )}
                            {medicine.frequency && (
                              <div>
                                <p className="text-sm text-text-secondary">Frequency</p>
                                <p className="font-medium">{medicine.frequency}</p>
                              </div>
                            )}
                            {medicine.duration && (
                              <div>
                                <p className="text-sm text-text-secondary">Duration</p>
                                <p className="font-medium">{medicine.duration}</p>
                              </div>
                            )}
                            {medicine.instructions && (
                              <div>
                                <p className="text-sm text-text-secondary">Instructions</p>
                                <p className="font-medium">{medicine.instructions}</p>
                              </div>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => handleAddMedicine(medicine)}
                          className="ml-4 bg-success text-white px-4 py-2 rounded-full text-sm whitespace-nowrap hover:bg-opacity-90"
                        >
                          Add Medicine
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Disclaimer */}
                <div className="bg-warning bg-opacity-10 border border-warning rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-warning mb-2">⚠️ Important</h3>
                  <p className="text-text text-sm">
                    This is an AI-powered analysis. While we strive for accuracy, please verify the extracted
                    information against your original prescription. Always follow your doctor's instructions
                    and consult them if you have any doubts.
                  </p>
                </div>

                {/* Next Steps */}
                <div className="glass p-6">
                  <h3 className="text-lg font-semibold mb-4">Next Steps</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="p-4 bg-primary bg-opacity-10 rounded-xl hover:bg-opacity-20 transition">
                      <p className="font-medium">Set Reminders</p>
                      <p className="text-sm text-text-secondary">Get notifications</p>
                    </button>
                    <button className="p-4 bg-success bg-opacity-10 rounded-xl hover:bg-opacity-20 transition">
                      <p className="font-medium">Check Interactions</p>
                      <p className="text-sm text-text-secondary">With other medicines</p>
                    </button>
                    <button className="p-4 bg-warning bg-opacity-10 rounded-xl hover:bg-opacity-20 transition">
                      <p className="font-medium">Side Effects</p>
                      <p className="text-sm text-text-secondary">Detailed information</p>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineScanner;
