import { NextResponse } from 'next/server';
import { fetchJson } from '../../../lib/contentSource';
import videosLocal from '../../../data/videos.json';

export async function GET() {
  try {
    const data = await fetchJson('videos.json');
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(videosLocal);
  }
}

