import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 1200,
  height: 600,
}

export const contentType = 'image/png'

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 72,
          background: '#ffffff',
          color: '#111827',
        }}
      >
        <div style={{ fontSize: 60, fontWeight: 900, lineHeight: 1.05 }}>
          EmiteMax
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, marginTop: 14, lineHeight: 1.1 }}>
          Emissão de NFe com IA
        </div>
        <div style={{ fontSize: 28, fontWeight: 600, marginTop: 22, opacity: 0.85 }}>
          NFe/NFCe/NFSe • Sugestão de NCM • 7 dias grátis
        </div>
      </div>
    ),
    size
  )
}
