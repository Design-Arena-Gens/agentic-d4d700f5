import { NextResponse } from 'next/server';
import { fetchJson } from '../../../lib/contentSource';
import textsLocal from '../../../data/texts.json';

export async function GET() {
  try {
    const data = await fetchJson('texts.json');
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(textsLocal);
  }
}

