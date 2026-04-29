import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FileCard from '../components/FileCard';
import { fileAPI } from '../services/api';
import { Upload, Loader, FolderOpen, TrendingUp } from 'lucide-react';
import { formatFileSize } from '../utils/helpers';

const Dashboard = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const response = await fileAPI.getAll();
      if (response.data.success) {
        setFiles(response.data.data);
      }
    } catch (err) {
      setError('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      try {
        await fileAPI.delete(id);
        setFiles(files.filter(file => file.id !== id));
      } catch (err) {
        alert('Failed to delete file');
      }
    }
  };

  const totalSize = files.reduce((acc, file) => acc + file.fileSize, 0);
  const filesByType = files.reduce((acc, file) => {
    const type = file.fileType.split('/')[0];
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Course Materials
          </h1>
          <p className="text-gray-600">Manage and share your educational content</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm font-medium mb-1">Total Files</p>
                <p className="text-3xl font-bold">{files.length}</p>
              </div>
              <FolderOpen className="w-12 h-12 text-primary-200" />
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Total Size</p>
                <p className="text-3xl font-bold">{formatFileSize(totalSize)}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-200" />
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">File Types</p>
                <p className="text-3xl font-bold">{Object.keys(filesByType).length}</p>
              </div>
              <Upload className="w-12 h-12 text-green-200" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/upload')}
            className="btn-primary"
          >
            <Upload className="w-5 h-5 mr-2 inline" />
            Upload New Material
          </button>
        </div>

        {/* Files Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="w-12 h-12 text-primary-600 animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-600 text-lg">{error}</p>
          </div>
        ) : files.length === 0 ? (
          <div className="text-center py-20">
            <FolderOpen className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No files yet</h3>
            <p className="text-gray-500 mb-6">Start by uploading your first course material</p>
            <button
              onClick={() => navigate('/upload')}
              className="btn-primary"
            >
              Upload Your First File
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {files.map((file) => (
              <FileCard key={file.id} file={file} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
