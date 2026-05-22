import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const { name, rowCount, columnCount, schema, sampleData } = await req.json();

    if (!session?.user?.id) {
      // Save without user association for demo mode
      return NextResponse.json({ id: null, saved: false });
    }

    const dataset = await prisma.dataset.create({
      data: {
        userId: session.user.id,
        name,
        rowCount,
        columnCount,
        schema,
        sampleData,
      },
    });

    return NextResponse.json({ id: dataset.id, saved: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ datasets: [] });
    }

    const datasets = await prisma.dataset.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: { id: true, name: true, rowCount: true, columnCount: true, createdAt: true },
    });

    return NextResponse.json({ datasets });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
