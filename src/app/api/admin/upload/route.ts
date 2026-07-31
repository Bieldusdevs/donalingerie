import { NextRequest, NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { CLOUDINARY_FOLDER, getCloudinary, isCloudinaryConfigured } from '@/lib/cloudinary'
import { createClient, isSupabaseServerConfigured } from '@/lib/supabase/server'
import { createAdminClient, hasServiceRole } from '@/lib/supabase/admin'

export const runtime = 'nodejs'

/** Verifica se o solicitante é um administrador autenticado */
async function isAdminRequest(): Promise<boolean> {
  if (!isSupabaseServerConfigured) return false
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user?.email) return false
    const db = hasServiceRole ? createAdminClient() : supabase
    const { data } = await db.from('admins').select('id').eq('email', user.email).maybeSingle()
    return Boolean(data)
  } catch {
    return false
  }
}

export async function POST(req: NextRequest) {
  if (!isCloudinaryConfigured) {
    return NextResponse.json(
      { error: 'Cloudinary não configurado. Defina as variáveis NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY e CLOUDINARY_API_SECRET.' },
      { status: 501 },
    )
  }

  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
  }

  try {
    getCloudinary()
    const formData = await req.formData()
    const files = formData.getAll('files') as File[]

    if (!files.length) {
      return NextResponse.json({ error: 'Nenhum arquivo enviado.' }, { status: 400 })
    }

    const urls: string[] = []

    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const url = await new Promise<string>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: CLOUDINARY_FOLDER,
            resource_type: 'image',
            transformation: [{ quality: 'auto', fetch_format: 'auto' }],
          },
          (error, result) => {
            if (error || !result) reject(error ?? new Error('Falha no upload'))
            else resolve(result.secure_url)
          },
        )
        stream.end(buffer)
      })
      urls.push(url)
    }

    return NextResponse.json({ urls })
  } catch (e) {
    console.error('[upload]', e)
    return NextResponse.json({ error: 'Erro ao enviar imagens para o Cloudinary.' }, { status: 500 })
  }
}
