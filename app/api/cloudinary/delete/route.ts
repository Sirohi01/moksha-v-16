import { NextRequest, NextResponse } from 'next/server';

// Dynamically import cloudinary to avoid build issues
let cloudinary: any = null;

async function getCloudinary() {
  if (!cloudinary) {
    try {
      const { v2 } = await import('cloudinary');
      cloudinary = v2;
      
      // Configure Cloudinary
      cloudinary.config({
        cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });
    } catch (error) {
      console.error('Failed to load Cloudinary:', error);
      return null;
    }
  }
  return cloudinary;
}

export async function POST(request: NextRequest) {
  try {
    const cloudinaryInstance = await getCloudinary();
    
    if (!cloudinaryInstance) {
      return NextResponse.json(
        { success: false, message: 'Cloudinary not configured' },
        { status: 500 }
      );
    }
    
    const { publicId } = await request.json();
    
    if (!publicId) {
      return NextResponse.json(
        { success: false, message: 'Public ID is required' },
        { status: 400 }
      );
    }
    
    // Delete the asset from Cloudinary
    const result = await cloudinaryInstance.uploader.destroy(publicId);
    
    return NextResponse.json({
      success: result.result === 'ok',
      result
    });
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete asset' },
      { status: 500 }
    );
  }
}