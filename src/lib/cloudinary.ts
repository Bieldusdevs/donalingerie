import { v2 as cloudinary } from 'cloudinary'

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || ''
const API_KEY = process.env.CLOUDINARY_API_KEY || ''
const API_SECRET = process.env.CLOUDINARY_API_SECRET || ''

export const isCloudinaryConfigured = Boolean(CLOUD_NAME && API_KEY && API_SECRET)

export function getCloudinary() {
  cloudinary.config({
    cloud_name: CLOUD_NAME,
    api_key: API_KEY,
    api_secret: API_SECRET,
    secure: true,
  })
  return cloudinary
}

export const CLOUDINARY_FOLDER = process.env.CLOUDINARY_FOLDER || 'dona-lingerie'

/** Otimiza qualquer URL do Cloudinary (f_auto + q_auto) */
export function cldUrl(url: string, transform = 'f_auto,q_auto'): string {
  if (!url.includes('res.cloudinary.com')) return url
  return url.replace('/image/upload/', `/image/upload/${transform}/`)
}
