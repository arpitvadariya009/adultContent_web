import { NextResponse } from 'next/server';
import { getReelsData } from '@/lib/data';

export async function GET() {
  const data = await getReelsData();
  // Return in expected format { models: [...] } if functionality relies on it, 
  // or just the array if we change the contract. 
  // The client expects { models: ... } from the raw API, but our getReelsData returns the processed array.
  // We should align. The client 'fetchReels' currently expects an array if it hits this endpoint 
  // BUT wait, existing 'fetchReels' calls axios.get('/api/reels') and expects response.data.models.
  // So we must wrap it back to match the contract OR update the client.
  // Let's update the contract to be simpler: return the array directly.
  return NextResponse.json({ models: data }); 
}
