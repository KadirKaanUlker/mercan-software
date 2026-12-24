import Image from 'next/image'
import Link from 'next/link'
import { GithubIcon, LinkedinIcon } from '@/components/icons/social'

const FOOTER_LINKS = [
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#projeler', label: 'Projeler' },
  { href: '#iletisim', label: 'İletişim' },
]

const SOCIALS = [
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/KadirKaanUlker' },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kadir-kaan-%C3%BClker-624b55353',
  },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-black px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <Link href="#top" className="flex items-center gap-2 text-white">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo-mark.png`}
                alt="Mercan Software logosu"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="text-base font-semibold tracking-tight">
                Mercan<span className="text-cyan-400">Software</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-neutral-400">
              Kurucu &amp; CEO Kadir Kaan Ülker liderliğinde; web, mobil ve bulut
              alanında uçtan uca yazılım geliştirme hizmeti sunuyoruz.
            </p>
          </div>

          <nav aria-label="Alt bilgi menüsü">
            <ul className="flex flex-col gap-2 sm:flex-row sm:gap-8">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-neutral-500">
          © {year} Mercan Software. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  )
}
