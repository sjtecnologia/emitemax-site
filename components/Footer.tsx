import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">EmiteMax</h3>
            <p className="text-gray-400">
              Sistema completo de emissão de NFe com Inteligência Artificial
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Produto</h4>
            <nav aria-label="Menu de produto">
            <ul className="space-y-2">
              <li>
                <Link href="/precos" className="text-gray-400 hover:text-white transition">
                  Preços
                </Link>
              </li>
            </ul>
            </nav>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <nav aria-label="Menu da empresa">
            <ul className="space-y-2">
              <li>
                <Link href="/sobre" className="text-gray-400 hover:text-white transition">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-gray-400 hover:text-white transition">
                  Contato
                </Link>
              </li>
            </ul>
            </nav>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <nav aria-label="Menu legal">
            <ul className="space-y-2">
              <li>
                <Link href="/termos" className="text-gray-400 hover:text-white transition">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="text-gray-400 hover:text-white transition">
                  Privacidade
                </Link>
              </li>
            </ul>
            </nav>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© 2026 EmiteMax. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
