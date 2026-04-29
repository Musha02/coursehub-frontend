import React from 'react';
import { Download, Trash2, FileText, Video, Image as ImageIcon } from 'lucide-react';
import { formatFileSize, formatDate } from '../utils/helpers';
import { fileAPI } from '../services/api';

const FileCard = ({ file, onDelete }) => {
  const getFileIcon = () => {
    if (file.fileType.includes('pdf')) {
      return <FileText className="w-12 h-12 text-red-500" />;
    } else if (file.fileType.includes('video')) {
      return <Video className="w-12 h-12 text-purple-500" />;
    } else if (file.fileType.includes('image')) {
      return <ImageIcon className="w-12 h-12 text-green-500" />;
    }
    return <FileText className="w-12 h-12 text-gray-500" />;
  };

  const handleDownload = async () => {
    try {
      const response = await fileAPI.download(file.id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', file.fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download file');
    }
  };

  return (
    <div className="card animate-fadeIn hover:scale-105 transition-transform duration-300">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 p-3 bg-gray-50 rounded-lg">
          {getFileIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate mb-1">
            {file.fileName}
          </h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p>Size: <span className="font-medium">{formatFileSize(file.fileSize)}</span></p>
            <p>Uploaded: <span className="font-medium">{formatDate(file.uploadDate)}</span></p>
            <p>By: <span className="font-medium text-primary-600">{file.uploadedBy}</span></p>
          </div>
        </div>
      </div>
      
      <div className="flex space-x-2 mt-4">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors duration-200"
        >
          <Download className="w-4 h-4" />
          <span>Download</span>
        </button>
        
        <button
          onClick={() => onDelete(file.id)}
          className="flex items-center justify-center space-x-2 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors duration-200"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default FileCard;
