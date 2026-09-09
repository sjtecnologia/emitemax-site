import Link from 'next/link'
import { Mail, MessageCircle, Clock } from 'lucide-react'
import { footerNav, contact, site } from '@/lib/site-content'

export default function Footer() {
  const year = new Date().getFullYear()
  const columns = [
    footerNav.produto,
    footerNav.solucoes,
    footerNav.empresa,
    footerNav.suporte,
    footerNav.legal,
  ]

  return (
    <footer className="bg-ink-900 text-white py-12 md:py-16" role="contentinfo">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6 mb-10">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-3">{site.name}</h3>
            <p className="text-ink-400 text-sm leading-relaxed">
              Emissão de notas fiscais eletrônicas com apoio de inteligência
              artificial para a rotina fiscal da sua empresa.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="font-semibold mb-4">{column.title}</h4>
              <nav aria-label={`Menu ${column.title.toLowerCase()}`}>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {'external' in link && link.external ? (
                        <a
                          href={link.href}
                          className="text-ink-400 hover:text-white transition-colors text-sm"
                          {...(link.href.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-ink-400 hover:text-white transition-colors text-sm"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ))}
        </div>

        <div className="border-t border-ink-800 pt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm text-ink-400 mb-8">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail size={16} aria-hidden="true" />
            {contact.email}
          </a>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <MessageCircle size={16} aria-hidden="true" />
            {contact.whatsappDisplay}
          </a>
          <p className="flex items-center gap-2">
            <Clock size={16} aria-hidden="true" />
            {contact.supportHours}
          </p>
        </div>

        <div className="border-t border-ink-800 pt-8 text-center text-ink-400 text-sm">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
