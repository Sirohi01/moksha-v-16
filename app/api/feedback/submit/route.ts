import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, role, city, rating, feedback, consent } = body;

    console.log('Feedback submission request:', { name, email, role, city, rating, feedback, consent });

    // Validate required fields
    if (!name || !email || !rating || !feedback) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Forward to backend server
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
    console.log('Forwarding to backend:', `${backendUrl}/api/feedback/submit`);
    
    const response = await fetch(`${backendUrl}/api/feedback/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        role: role || 'other',
        city: city || '',
        rating: parseInt(rating),
        feedback,
        consent: consent || false,
        submittedAt: new Date().toISOString()
      }),
    });

    console.log('Backend response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend error response:', errorText);
      throw new Error(`Backend request failed: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    console.log('Backend success response:', result);
    return NextResponse.json(result);

  } catch (error: any) {
    console.error('Feedback submission error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to submit feedback',
        details: error.message 
      },
      { status: 500 }
    );
  }
}