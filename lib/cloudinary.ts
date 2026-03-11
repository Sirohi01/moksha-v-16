// Cloudinary Integration for Phase A
// Basic setup for media management

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  uploadPreset: string;
}

export interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  url: string;
  format: string;
  resource_type: string;
  bytes: number;
  width?: number;
  height?: number;
  created_at: string;
}

export interface MediaAsset {
  id: string;
  publicId: string;
  url: string;
  secureUrl: string;
  format: string;
  resourceType: 'image' | 'video' | 'raw';
  bytes: number;
  width?: number;
  height?: number;
  folder?: string;
  tags?: string[];
  altText?: string;
  title?: string;
  description?: string;
  uploadedBy: string;
  uploadedAt: Date;
  status: 'pending' | 'approved' | 'rejected';
}

// Cloudinary configuration
export const getCloudinaryConfig = (): CloudinaryConfig => {
  return {
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'moksha_seva_uploads'
  };
};

// Upload widget configuration
export const getUploadWidgetConfig = (folder?: string) => {
  const config = getCloudinaryConfig();
  
  return {
    cloudName: config.cloudName,
    uploadPreset: config.uploadPreset,
    folder: folder || 'moksha-seva',
    sources: ['local', 'url', 'camera'],
    multiple: true,
    maxFiles: 10,
    maxFileSize: 10000000, // 10MB
    resourceType: 'auto',
    clientAllowedFormats: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'mp4', 'mov', 'avi'],
    cropping: true,
    croppingAspectRatio: null,
    croppingDefaultSelectionRatio: 1,
    croppingShowBackButton: true,
    croppingCoordinatesMode: 'custom',
    theme: 'minimal',
    styles: {
      palette: {
        window: '#FFFFFF',
        windowBorder: '#90A0B3',
        tabIcon: '#7ab800',
        menuIcons: '#5A616A',
        textDark: '#000000',
        textLight: '#FFFFFF',
        link: '#7ab800',
        action: '#FF620C',
        inactiveTabIcon: '#0E2F5A',
        error: '#F44235',
        inProgress: '#0078FF',
        complete: '#20B832',
        sourceBg: '#E4EBF1'
      }
    }
  };
};

// Client-side upload function
export const uploadToCloudinary = async (
  file: File,
  folder?: string,
  onProgress?: (progress: number) => void
): Promise<CloudinaryUploadResult> => {
  return new Promise((resolve, reject) => {
    const config = getCloudinaryConfig();
    const formData = new FormData();
    
    formData.append('file', file);
    formData.append('upload_preset', config.uploadPreset);
    if (folder) {
      formData.append('folder', folder);
    }
    
    const xhr = new XMLHttpRequest();
    
    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && onProgress) {
        const progress = (event.loaded / event.total) * 100;
        onProgress(progress);
      }
    });
    
    xhr.addEventListener('load', () => {
      if (xhr.status === 200) {
        const result = JSON.parse(xhr.responseText);
        resolve(result);
      } else {
        reject(new Error(`Upload failed with status ${xhr.status}`));
      }
    });
    
    xhr.addEventListener('error', () => {
      reject(new Error('Upload failed'));
    });
    
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${config.cloudName}/upload`);
    xhr.send(formData);
  });
};

// Generate optimized URL
export const getOptimizedUrl = (
  publicId: string,
  options: {
    width?: number;
    height?: number;
    crop?: 'fill' | 'fit' | 'scale' | 'crop';
    quality?: 'auto' | number;
    format?: 'auto' | 'webp' | 'jpg' | 'png';
  } = {}
): string => {
  const config = getCloudinaryConfig();
  const baseUrl = `https://res.cloudinary.com/${config.cloudName}/image/upload`;
  
  const transformations = [];
  
  if (options.width) transformations.push(`w_${options.width}`);
  if (options.height) transformations.push(`h_${options.height}`);
  if (options.crop) transformations.push(`c_${options.crop}`);
  if (options.quality) transformations.push(`q_${options.quality}`);
  if (options.format) transformations.push(`f_${options.format}`);
  
  const transformString = transformations.length > 0 ? `/${transformations.join(',')}` : '';
  
  return `${baseUrl}${transformString}/${publicId}`;
};

// Delete asset from Cloudinary
export const deleteFromCloudinary = async (publicId: string): Promise<boolean> => {
  try {
    // Check if Cloudinary is configured
    const config = getCloudinaryConfig();
    if (!config.cloudName) {
      console.warn('Cloudinary not configured - cannot delete');
      return false;
    }
    
    const response = await fetch('/api/cloudinary/delete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ publicId }),
    });
    
    const result = await response.json();
    return result.success;
  } catch (error) {
    console.error('Failed to delete from Cloudinary:', error);
    return false;
  }
};

// Get folder contents
export const getFolderContents = async (folder: string): Promise<MediaAsset[]> => {
  try {
    // Check if Cloudinary is configured
    const config = getCloudinaryConfig();
    if (!config.cloudName) {
      console.warn('Cloudinary not configured - returning empty array');
      return [];
    }
    
    const response = await fetch(`/api/cloudinary/folder?folder=${encodeURIComponent(folder)}`);
    const result = await response.json();
    
    if (!result.success) {
      console.warn('Cloudinary API error:', result.message);
      return [];
    }
    
    return result.resources || [];
  } catch (error) {
    console.error('Failed to get folder contents:', error);
    return [];
  }
};

// Predefined folders for organization
export const MEDIA_FOLDERS = {
  GALLERY: 'moksha-seva/gallery',
  PRESS: 'moksha-seva/press',
  DOCUMENTARIES: 'moksha-seva/documentaries',
  STORIES: 'moksha-seva/stories',
  CAMPAIGNS: 'moksha-seva/campaigns',
  TEAM: 'moksha-seva/team',
  UPLOADS: 'moksha-seva/uploads',
  TEMP: 'moksha-seva/temp'
} as const;

// Helper function to get folder from URL
export const getFolderFromUrl = (url: string): string => {
  const match = url.match(/\/moksha-seva\/([^\/]+)/);
  return match ? match[1] : 'uploads';
};

// Validate file type
export const isValidFileType = (file: File): boolean => {
  const validTypes = [
    'image/jpeg',
    'image/jpg', 
    'image/png',
    'image/gif',
    'image/webp',
    'image/svg+xml',
    'video/mp4',
    'video/mov',
    'video/avi'
  ];
  
  return validTypes.includes(file.type);
};

// Format file size
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Generate thumbnail URL
export const getThumbnailUrl = (publicId: string, size: number = 150): string => {
  return getOptimizedUrl(publicId, {
    width: size,
    height: size,
    crop: 'fill',
    quality: 'auto',
    format: 'auto'
  });
};