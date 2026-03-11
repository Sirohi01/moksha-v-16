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

export async function GET(request: NextRequest) {
  try {
    const cloudinaryInstance = await getCloudinary();
    
    if (!cloudinaryInstance) {
      return NextResponse.json(
        { success: false, message: 'Cloudinary not configured' },
        { status: 500 }
      );
    }
    
    const { searchParams } = new URL(request.url);
    const folder = searchParams.get('folder') || '';
    
    // Get resources from the specified folder
    const result = await cloudinaryInstance.search
      .expression(`folder:${folder}/*`)
      .sort_by([['created_at', 'desc']])
      .max_results(100)
      .execute();
    
    return NextResponse.json({
      success: true,
      resources: result.resources,
      total_count: result.total_count
    });
  } catch (error) {
    console.error('Cloudinary folder fetch error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch folder contents' },
      { status: 500 }
    );
  }
}