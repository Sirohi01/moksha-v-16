import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-middleware';
import { scheduleContent, isContentScheduled, shouldPublishScheduledContent } from '@/lib/content';
import type { PageContent } from '@/lib/content';

// Mock scheduled content database
let scheduledContentDB: Record<string, PageContent> = {};

// GET - Fetch scheduled content
export async function GET(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'read');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status'); // 'scheduled', 'ready', 'all'

    let scheduledContent = Object.values(scheduledContentDB);

    // Filter by status
    if (status === 'scheduled') {
      scheduledContent = scheduledContent.filter(content => 
        isContentScheduled(content)
      );
    } else if (status === 'ready') {
      scheduledContent = scheduledContent.filter(content => 
        shouldPublishScheduledContent(content)
      );
    }

    // Sort by scheduled date
    scheduledContent.sort((a, b) => {
      const dateA = a.scheduledAt ? new Date(a.scheduledAt).getTime() : 0;
      const dateB = b.scheduledAt ? new Date(b.scheduledAt).getTime() : 0;
      return dateA - dateB;
    });

    return NextResponse.json({
      success: true,
      scheduledContent,
      totalCount: scheduledContent.length
    });

  } catch (error) {
    console.error('Scheduled content GET error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Schedule content for publishing
export async function POST(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'update');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { contentId, scheduledAt } = body;

    if (!contentId || !scheduledAt) {
      return NextResponse.json(
        { success: false, message: 'Content ID and scheduled date are required' },
        { status: 400 }
      );
    }

    const scheduledDate = new Date(scheduledAt);
    if (scheduledDate <= new Date()) {
      return NextResponse.json(
        { success: false, message: 'Scheduled date must be in the future' },
        { status: 400 }
      );
    }

    // In real implementation, fetch content from database
    // For now, create mock content
    const content: PageContent = {
      id: contentId,
      page: 'mock-page',
      status: 'approved',
      version: 1,
      createdBy: user.id,
      updatedBy: user.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      sections: []
    };

    const scheduledContent = scheduleContent(content, scheduledDate);
    scheduledContentDB[contentId] = scheduledContent;

    return NextResponse.json({
      success: true,
      message: 'Content scheduled successfully',
      scheduledContent
    });

  } catch (error) {
    console.error('Content scheduling error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT - Update scheduled content
export async function PUT(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'update');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { contentId, scheduledAt } = body;

    if (!contentId) {
      return NextResponse.json(
        { success: false, message: 'Content ID is required' },
        { status: 400 }
      );
    }

    const existingContent = scheduledContentDB[contentId];
    if (!existingContent) {
      return NextResponse.json(
        { success: false, message: 'Scheduled content not found' },
        { status: 404 }
      );
    }

    if (scheduledAt) {
      const scheduledDate = new Date(scheduledAt);
      if (scheduledDate <= new Date()) {
        return NextResponse.json(
          { success: false, message: 'Scheduled date must be in the future' },
          { status: 400 }
        );
      }
      existingContent.scheduledAt = scheduledDate;
    }

    existingContent.updatedBy = user.id;
    existingContent.updatedAt = new Date();

    scheduledContentDB[contentId] = existingContent;

    return NextResponse.json({
      success: true,
      message: 'Scheduled content updated successfully',
      scheduledContent: existingContent
    });

  } catch (error) {
    console.error('Scheduled content update error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Cancel scheduled content
export async function DELETE(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'update');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const contentId = searchParams.get('contentId');

    if (!contentId) {
      return NextResponse.json(
        { success: false, message: 'Content ID is required' },
        { status: 400 }
      );
    }

    if (!scheduledContentDB[contentId]) {
      return NextResponse.json(
        { success: false, message: 'Scheduled content not found' },
        { status: 404 }
      );
    }

    delete scheduledContentDB[contentId];

    return NextResponse.json({
      success: true,
      message: 'Scheduled content cancelled successfully'
    });

  } catch (error) {
    console.error('Scheduled content deletion error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}