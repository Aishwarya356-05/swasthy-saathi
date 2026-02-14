import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { DocumentArrowUpIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';

const ReportUploader = ({ onUpload }) => {
  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        onUpload({
          file: reader.result,
          name: file.name,
          type: file.type,
          size: file.size
        });
      };
      reader.readAsDataURL(file);
    });
    toast.success(`${acceptedFiles.length} file(s) uploaded`);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'application/pdf': ['.pdf']
    },
    maxSize: 10485760 // 10MB
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition
        ${isDragActive 
          ? 'border-primary bg-primary bg-opacity-5' 
          : 'border-gray-300 dark:border-gray-600 hover:border-primary hover:bg-opacity-5'
        }`}
    >
      <input {...getInputProps()} />
      <div className="flex justify-center mb-4">
        {isDragActive ? (
          <DocumentArrowUpIcon className="w-16 h-16 text-primary" />
        ) : (
          <PhotoIcon className="w-16 h-16 text-text-secondary" />
        )}
      </div>
      <p className="text-lg font-medium mb-2">
        {isDragActive ? 'Drop your files here' : 'Drag & drop medical reports'}
      </p>
      <p className="text-sm text-text-secondary mb-4">
        Supports: Images (JPG, PNG) and PDF (up to 10MB)
      </p>
      <button className="bg-primary text-white px-6 py-2 rounded-full text-sm hover:bg-opacity-90">
        Browse Files
      </button>
    </div>
  );
};

export default ReportUploader;
