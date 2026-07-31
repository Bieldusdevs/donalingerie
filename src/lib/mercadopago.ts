import { MercadoPagoConfig, Preference, Payment } from 'mercadopago'

const ACCESS_TOKEN = process.env.MP_ACCESS_TOKEN || ''

export const isMercadoPagoConfigured = Boolean(
  ACCESS_TOKEN && (ACCESS_TOKEN.startsWith('APP_USR-') || ACCESS_TOKEN.startsWith('TEST-')),
)

export function getMpClient() {
  return new MercadoPagoConfig({ accessToken: ACCESS_TOKEN })
}

export function getPreference() {
  return new Preference(getMpClient())
}

export function getPayment() {
  return new Payment(getMpClient())
}
