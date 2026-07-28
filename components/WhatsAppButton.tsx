'use client'

export default function WhatsAppButton() {
  const phoneNumber = '5517997526150' // Formato internacional
  const message = 'Olá! Gostaria de saber mais sobre o EmiteMax.'

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Falar no WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-8 h-8 fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-5.247 1.407 1.413-5.244-0.292-0.508c-1.344-2.33-2.052-4.973-2.052-7.627 0-8.27 6.73-15 15-15s15 6.73 15 15-6.73 15-15 15z"/>
        <path d="M23.87 19.24c-0.36-0.18-2.127-1.050-2.457-1.17-0.33-0.12-0.57-0.18-0.81 0.18-0.24 0.36-0.93 1.17-1.14 1.41-0.21 0.24-0.42 0.27-0.78 0.090-0.36-0.18-1.52-0.56-2.895-1.787-1.070-0.955-1.793-2.134-2.003-2.494-0.21-0.36-0.022-0.555 0.158-0.735 0.162-0.161 0.36-0.42 0.54-0.63 0.18-0.21 0.24-0.36 0.36-0.60 0.12-0.24 0.060-0.45-0.030-0.63-0.090-0.18-0.81-1.95-1.11-2.67-0.29-0.7-0.585-0.605-0.81-0.616-0.21-0.010-0.45-0.012-0.69-0.012s-0.63 0.090-0.96 0.45c-0.33 0.36-1.26 1.230-1.26 3s1.29 3.48 1.47 3.72c0.18 0.24 2.535 3.870 6.141 5.427 0.858 0.370 1.528 0.591 2.050 0.757 0.862 0.274 1.646 0.236 2.267 0.143 0.692-0.103 2.127-0.87 2.427-1.71 0.3-0.84 0.3-1.56 0.21-1.71-0.090-0.15-0.33-0.24-0.69-0.42z"/>
      </svg>
      <span className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Fale conosco
      </span>
    </button>
  )
}
