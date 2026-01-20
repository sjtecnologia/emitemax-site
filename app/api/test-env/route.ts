import { NextResponse } from 'next/server'

export async function GET() {
  const decodedPassword = process.env.DB_PASSWORD_BASE64 
    ? Buffer.from(process.env.DB_PASSWORD_BASE64, 'base64').toString('utf-8')
    : null

  return NextResponse.json({
    DB_HOST: process.env.DB_HOST,
    DB_PORT: process.env.DB_PORT,
    DB_NAME: process.env.DB_NAME,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD_BASE64_EXISTS: !!process.env.DB_PASSWORD_BASE64,
    DB_PASSWORD_DECODED_LENGTH: decodedPassword?.length,
    DB_PASSWORD_DECODED_FIRST_3: decodedPassword?.substring(0, 3),
    DB_PASSWORD_DECODED_LAST_3: decodedPassword?.substring(decodedPassword.length - 3),
    DB_SSL: process.env.DB_SSL,
  })
}
