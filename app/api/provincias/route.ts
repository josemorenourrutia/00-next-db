// app/api/provincias/route.ts
import { NextResponse } from 'next/server';
import Provincia from '@/models/Provincia';

export async function GET() {
  try {
    const provincias = await Provincia.findAll();
    return NextResponse.json(provincias);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Error al obtener provincias' },
      { status: 500 }
    );
  }
}

// Agrega esto al final del archivo (después del GET)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const provincia = await Provincia.create({
      nombre: body.nombre,
    });
    return NextResponse.json(provincia, { status: 201 });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al crear provincia' },
      { status: 500 }
    );
  }
}