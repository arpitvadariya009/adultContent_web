import { NextResponse } from 'next/server';
import { EpornerResponse } from '@/models/EpornerResponse';

// Generate mock videos function
function generateMockVideos(limit, page, query) {
  const videos = [];
  const startIndex = (page - 1) * limit;
  
  for (let i = 0; i < limit; i++) {
    const id = `mock_${page}_${i}`;
    const title = query ? `${query} Video ${i + 1}` : `Latest Video ${i + 1}`;
    const views = Math.floor(Math.random() * 10000) + 100;
    const length_sec = Math.floor(Math.random() * 2000) + 600;
    const length_min = `${Math.floor(length_sec / 60)}:${(length_sec % 60).toString().padStart(2, '0')}`;
    
    videos.push({
      id,
      title,
      keywords: query || "latest,video,entertainment",
      views,
      rate: (Math.random() * 2 + 3).toFixed(2),
      url: `https://example.com/video-${id}`,
      added: new Date().toISOString(),
      length_sec,
      length_min,
      embed: `https://example.com/embed/${id}`,
      default_thumb: {
        size: "big",
        width: 640,
        height: 360,
        src: `https://picsum.photos/seed/${id}/640/360.jpg`
      },
      thumbs: [
        { size: "big", width: 640, height: 360, src: `https://picsum.photos/seed/${id}/640/360.jpg` }
      ]
    });
  }
  
  return videos;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1';
  const limit = searchParams.get('limit') || '100';
  const q = searchParams.get('q') || '';
  const rate = searchParams.get('rate') || '';
  const minViews = searchParams.get('min_views') || '';
  
  try {
    console.log(`Fetching external API for query: "${q}", page: ${page}, limit: ${limit}`);
    
    // Build the external API URL
    const baseUrl = 'http://194.238.17.199:5555';
    const endpoint = '/api/videos';
    
    const params = new URLSearchParams({
      page: page,
      limit: limit,
      q: q
    });
    
    if (rate) params.append('rate', rate);
    if (minViews) params.append('min_views', minViews);
    
    const fullUrl = `${baseUrl}${endpoint}?${params.toString()}`;
    
    console.log('Full API URL:', fullUrl);
    
    const response = await fetch(fullUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('=== External API Response ===');
    console.log('Response data:', data);
    console.log('==========================');
    
    // Handle the new API response structure
    const videos = data.videos || [];
    const totalPages = data.totalPages || Math.ceil(1000 / parseInt(limit));
    const totalVideos = data.totalVideos || 1000;
    
    // Transform the response to match our expected format
    const transformedData = {
      count: videos.length,
      start: (parseInt(page) - 1) * parseInt(limit),
      per_page: parseInt(limit),
      page: parseInt(page),
      time_ms: 9,
      total_count: totalVideos,
      total_pages: totalPages,
      videos: videos
    };
    
    const ePornerResponse = new EpornerResponse(transformedData);
    
    return NextResponse.json(ePornerResponse.toJSON(), {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  } catch (error) {
    console.log("API error:", error);
    
    // Return fallback mock data
    const mockData = {
      "count": parseInt(limit) || 100,
      "start": (parseInt(page) - 1) * parseInt(limit) || 100,
      "per_page": parseInt(limit) || 100,
      "page": parseInt(page) || 1,
      "time_ms": 9,
      "total_count": 1000,
      "total_pages": Math.ceil(1000 / (parseInt(limit) || 100)),
      "videos": generateMockVideos(parseInt(limit) || 100, parseInt(page) || 1, q)
    };
    
    const ePornerResponse = new EpornerResponse(mockData);
    return NextResponse.json(ePornerResponse.toJSON(), {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
