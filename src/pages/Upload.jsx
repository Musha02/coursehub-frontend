import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Upload, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { fileAPI } from '../services/api';
import { validateFile, formatFileSize } from '../utils/helpers';

const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    setError('');
    setSuccess(false);

    if (file) {
      const validation = validateFile(file);
      if (!validation.valid) {
        setError(validation.error);
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError('');
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      await fileAPI.upload(formData, (progressEvent) => {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setUploadProgress(progress);
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const validation = validateFile(file);
      if (!validation.valid) {
        setError(validation.error);
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Upload Course Material
          </h1>
          <p className="text-gray-600">
            Share your educational content with students
          </p>
        </div>

        <div className="card animate-fadeIn">
          {success ? (
            <div className="text-center py-12 animate-slideUp">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Upload Successful!</h3>
              <p className="text-gray-600">Redirecting to dashboard...</p>
            </div>
          ) : (
            <>
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-3 border-dashed border-primary-300 rounded-xl p-12 text-center hover:border-primary-500 transition-all duration-300 bg-primary-50/50"
              >
                <Upload className="w-16 h-16 text-primary-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Drop your file here or click to browse
                </h3>
                <p className="text-gray-600 mb-4">
                  Supported formats: PDF, MP4, JPG, PNG (Max 50MB)
                </p>
                <input
                  type="file"
                  onChange={handleFileSelect}
                  accept=".pdf,.mp4,.jpg,.jpeg,.png"
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="btn-secondary inline-block cursor-pointer"
                >
                  Choose File
                </label>
              </div>

              {selectedFile && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg animate-slideUp">
                  <div className="flex items-center space-x-4">
                    <FileText className="w-10 h-10 text-primary-600" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{selectedFile.name}</p>
                      <p className="text-sm text-gray-600">{formatFileSize(selectedFile.size)}</p>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded animate-fadeIn">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <p className="text-red-700">{error}</p>
                  </div>
                </div>
              )}

              {uploading && (
                <div className="mt-6 animate-fadeIn">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Uploading...</span>
                    <span className="text-sm font-medium text-primary-600">{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-purple-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={!selectedFile || uploading}
                className="w-full mt-6 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? 'Uploading...' : 'Upload File'}
              </button>
            </>
          )}
        </div>

        <div className="mt-8 card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Guidelines</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start space-x-2">
              <span className="text-primary-600 mt-1">•</span>
              <span>Maximum file size: 50MB</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-600 mt-1">•</span>
              <span>Accepted formats: PDF documents, MP4 videos, JPG/PNG images</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-600 mt-1">•</span>
              <span>Ensure your content is educational and appropriate</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-600 mt-1">•</span>
              <span>Use descriptive file names for better organization</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
