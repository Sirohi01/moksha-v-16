'use client';
import { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, 
  Upload, 
  Folder, 
  Search,
  Filter,
  Grid,
  List,
  Trash2,
  Eye,
  Download,
  Plus,
  X
} from 'lucide-react';
import { 
  uploadToCloudinary, 
  getFolderContents, 
  deleteFromCloudinary,
  getThumbnailUrl,
  formatFileSize,
  isValidFileType,
  MEDIA_FOLDERS,
  getCloudinaryConfig
} from '@/lib/cloudinary';
import { getStoredAuth, logActivity } from '@/lib/auth-middleware';
import Pagination from '@/components/ui/Pagination';
import type { MediaAsset } from '@/lib/cloudinary';

export default function MediaManagementPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [filteredAssets, setFilteredAssets] = useState<MediaAsset[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string>(MEDIA_FOLDERS.GALLERY);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssets, setSelectedAssets] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    loadAssets();
  }, [selectedFolder]);

  useEffect(() => {
    filterAssets();
  }, [assets, searchTerm]);

  useEffect(() => {
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [filteredAssets]);

  const loadAssets = async () => {
    try {
      // Check if Cloudinary is configured
      const config = getCloudinaryConfig();
      if (!config.cloudName) {
        console.warn('Cloudinary not configured - using mock data');
        setAssets([]);
        return;
      }
      
      const folderAssets = await getFolderContents(selectedFolder);
      setAssets(folderAssets);
    } catch (error) {
      console.error('Failed to load assets:', error);
      setAssets([]);
    }
  };

  const filterAssets = () => {
    let filtered = [...assets];
    
    if (searchTerm) {
      filtered = filtered.filter(asset => 
        asset.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.altText?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.publicId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredAssets(filtered);
  };

  const handleFileUpload = async (files: FileList) => {
    if (!currentUser) return;
    
    setUploading(true);
    const uploadPromises = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      if (!isValidFileType(file)) {
        alert(`Invalid file type: ${file.name}`);
        continue;
      }
      
      const uploadPromise = uploadToCloudinary(
        file,
        selectedFolder,
        (progress) => {
          setUploadProgress(prev => ({
            ...prev,
            [file.name]: progress
          }));
        }
      );
      
      uploadPromises.push(uploadPromise);
    }
    
    try {
      const results = await Promise.all(uploadPromises);
      
      // Log upload activity
      await logActivity(
        currentUser,
        'upload',
        'media',
        { 
          folder: selectedFolder,
          files: results.map(r => r.public_id)
        }
      );
      
      // Reload assets
      await loadAssets();
      setShowUploadModal(false);
      setUploadProgress({});
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Some uploads failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteAsset = async (publicId: string) => {
    if (!confirm('Are you sure you want to delete this asset?')) return;
    
    try {
      const success = await deleteFromCloudinary(publicId);
      
      if (success && currentUser) {
        await logActivity(
          currentUser,
          'delete',
          'media',
          { publicId }
        );
        
        await loadAssets();
      } else {
        alert('Failed to delete asset');
      }
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Failed to delete asset');
    }
  };

  const handleBulkDelete = async () => {
    if (selectedAssets.length === 0) return;
    
    if (!confirm(`Are you sure you want to delete ${selectedAssets.length} assets?`)) return;
    
    try {
      const deletePromises = selectedAssets.map(publicId => deleteFromCloudinary(publicId));
      await Promise.all(deletePromises);
      
      if (currentUser) {
        await logActivity(
          currentUser,
          'bulk_delete',
          'media',
          { assets: selectedAssets }
        );
      }
      
      setSelectedAssets([]);
      await loadAssets();
    } catch (error) {
      console.error('Bulk delete failed:', error);
      alert('Some deletions failed');
    }
  };

  const toggleAssetSelection = (publicId: string) => {
    setSelectedAssets(prev => 
      prev.includes(publicId)
        ? prev.filter(id => id !== publicId)
        : [...prev, publicId]
    );
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredAssets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentAssets = filteredAssets.slice(startIndex, endIndex);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
            <ImageIcon className="w-8 h-8 text-saffron-600" />
            Media Library
          </h1>
          <p className="text-stone-600 mt-1">
            Manage images, videos, and other media assets
          </p>
        </div>
        
        <button
          onClick={() => setShowUploadModal(true)}
          disabled={!getCloudinaryConfig().cloudName}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            getCloudinaryConfig().cloudName 
              ? 'bg-saffron-600 text-white hover:bg-saffron-700' 
              : 'bg-stone-300 text-stone-500 cursor-not-allowed'
          }`}
        >
          <Plus className="w-4 h-4" />
          Upload Media
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          {/* Folder Selection */}
          <div className="flex items-center gap-4">
            <Folder className="w-5 h-5 text-stone-500" />
            <select
              value={selectedFolder}
              onChange={(e) => setSelectedFolder(e.target.value)}
              className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            >
              <option value={MEDIA_FOLDERS.GALLERY}>Gallery</option>
              <option value={MEDIA_FOLDERS.PRESS}>Press</option>
              <option value={MEDIA_FOLDERS.DOCUMENTARIES}>Documentaries</option>
              <option value={MEDIA_FOLDERS.STORIES}>Stories</option>
              <option value={MEDIA_FOLDERS.CAMPAIGNS}>Campaigns</option>
              <option value={MEDIA_FOLDERS.TEAM}>Team</option>
              <option value={MEDIA_FOLDERS.UPLOADS}>Uploads</option>
            </select>
          </div>

          {/* Search and View Controls */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center border border-stone-300 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-saffron-600 text-white' : 'text-stone-600'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-saffron-600 text-white' : 'text-stone-600'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            >
              <option value={6}>6 per page</option>
              <option value={12}>12 per page</option>
              <option value={24}>24 per page</option>
              <option value={48}>48 per page</option>
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className="mt-4 text-sm text-stone-600">
          Showing {startIndex + 1}-{Math.min(endIndex, filteredAssets.length)} of {filteredAssets.length} assets
        </div>

        {/* Bulk Actions */}
        {selectedAssets.length > 0 && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center justify-between">
            <span className="text-sm text-blue-800">
              {selectedAssets.length} asset(s) selected
            </span>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              Delete Selected
            </button>
          </div>
        )}
      </div>

      {/* Assets Grid/List */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        {!getCloudinaryConfig().cloudName ? (
          <div className="p-12 text-center text-stone-500">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">Cloudinary Not Configured</p>
            <p className="mb-4">Please set up your Cloudinary credentials to use media management.</p>
            <div className="text-left bg-stone-100 p-4 rounded-lg max-w-md mx-auto">
              <p className="text-sm font-medium mb-2">Add to your .env.local:</p>
              <code className="text-xs text-stone-600 block">
                NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name<br/>
                CLOUDINARY_API_KEY=your_api_key<br/>
                CLOUDINARY_API_SECRET=your_api_secret
              </code>
            </div>
          </div>
        ) : filteredAssets.length === 0 ? (
          <div className="p-12 text-center text-stone-500">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No assets found</p>
            <p>Upload some media files to get started</p>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 p-6">
                {currentAssets.map((asset) => (
                  <div
                    key={asset.publicId}
                    className={`relative group border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${
                      selectedAssets.includes(asset.publicId)
                        ? 'border-saffron-500 ring-2 ring-saffron-200'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                    onClick={() => toggleAssetSelection(asset.publicId)}
                  >
                    <div className="aspect-square bg-stone-100">
                      {asset.resourceType === 'image' ? (
                        <img
                          src={getThumbnailUrl(asset.publicId)}
                          alt={asset.altText || asset.title || 'Media asset'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-stone-400" />
                        </div>
                      )}
                    </div>
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(asset.secureUrl, '_blank');
                          }}
                          className="p-2 bg-white rounded-full text-stone-600 hover:text-saffron-600"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteAsset(asset.publicId);
                          }}
                          className="p-2 bg-white rounded-full text-stone-600 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Selection indicator */}
                    {selectedAssets.includes(asset.publicId) && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-saffron-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-stone-200">
                {currentAssets.map((asset) => (
                  <div
                    key={asset.publicId}
                    className={`p-4 flex items-center gap-4 hover:bg-stone-50 cursor-pointer ${
                      selectedAssets.includes(asset.publicId) ? 'bg-saffron-50' : ''
                    }`}
                    onClick={() => toggleAssetSelection(asset.publicId)}
                  >
                    <div className="w-12 h-12 bg-stone-100 rounded overflow-hidden flex-shrink-0">
                      {asset.resourceType === 'image' ? (
                        <img
                          src={getThumbnailUrl(asset.publicId, 48)}
                          alt={asset.altText || 'Asset'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ImageIcon className="w-6 h-6 text-stone-400" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <p className="font-medium text-stone-900">{asset.title || asset.publicId}</p>
                      <p className="text-sm text-stone-600">
                        {asset.format?.toUpperCase()} • {formatFileSize(asset.bytes)}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(asset.secureUrl, '_blank');
                        }}
                        className="p-2 text-stone-400 hover:text-saffron-600 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteAsset(asset.publicId);
                        }}
                        className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                totalItems={filteredAssets.length}
                itemsPerPage={itemsPerPage}
              />
            )}
          </>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-stone-900">Upload Media</h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-1 text-stone-400 hover:text-stone-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="border-2 border-dashed border-stone-300 rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 mx-auto mb-4 text-stone-400" />
              <p className="text-stone-600 mb-4">
                Drag and drop files here, or click to select
              </p>
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center gap-2 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4" />
                Select Files
              </label>
            </div>
            
            {/* Upload Progress */}
            {Object.keys(uploadProgress).length > 0 && (
              <div className="mt-4 space-y-2">
                {Object.entries(uploadProgress).map(([filename, progress]) => (
                  <div key={filename}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="truncate">{filename}</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-stone-200 rounded-full h-2">
                      <div
                        className="bg-saffron-600 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}