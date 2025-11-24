import { NextResponse } from 'next/server';
import { fetchJson } from '../../../lib/contentSource';
import songsLocal from '../../../data/songs.json';

export async function GET() {
  try {
    const data = await fetchJson('songs.json');
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(songsLocal);
  }
}

