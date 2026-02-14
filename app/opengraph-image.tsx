import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpenGraphImage() {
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
        <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.05 }}>
          EmiteMax
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, marginTop: 16, lineHeight: 1.1 }}>
          Emissão de NFe com Inteligência Artificial
        </div>
        <div style={{ fontSize: 30, fontWeight: 600, marginTop: 24, opacity: 0.85 }}>
          IA sugere NCM automaticamente • Teste grátis por 7 dias
        </div>
      </div>
    ),
    size
  )
}
