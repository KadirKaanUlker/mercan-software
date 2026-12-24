'use client'

import { FormEvent, useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'

const CONTACT_INFO = [
  { icon: Mail, label: 'kadirkaanulker@gmail.com', href: 'mailto:kadirkaanulker@gmail.com' },
  { icon: Phone, label: '+90 531 512 39 55', href: 'tel:+905315123955' },
  { icon: MapPin, label: 'İstanbul, Türkiye', href: undefined },
] as const

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-baslik"
      className="bg-neutral-950 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            İletişim
          </span>
          <h2
            id="iletisim-baslik"
            className="mt-3 text-3xl font-bold text-white sm:text-4xl"
          >
            Projenizi konuşalım
          </h2>
          <p className="mt-4 max-w-md text-neutral-400">
            Web sitesi, mobil uygulama veya randevu sisteminiz için ücretsiz ön
            görüşme planlamak üzere formu doldurun, en kısa sürede dönüş yapalım.
          </p>

          <address className="mt-8 space-y-4 not-italic">
            {CONTACT_INFO.map(({ icon: Icon, label, href }) => (
              <div key={label} className="flex items-center gap-3 text-neutral-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Icon className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                </span>
                {href ? (
                  <a href={href} className="text-sm hover:text-white">
                    {label}
                  </a>
                ) : (
                  <span className="text-sm">{label}</span>
                )}
              </div>
            ))}
          </address>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          {isSubmitted ? (
            <div
              role="status"
              className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
            >
              <CheckCircle2 className="h-10 w-10 text-cyan-400" aria-hidden="true" />
              <p className="mt-4 text-lg font-semibold text-white">
                Bu bir demo formudur
              </p>
              <p className="mt-2 text-sm text-neutral-400">
                Mesajınız gönderilmedi. Bize ulaşmak için{' '}
                <a href="mailto:kadirkaanulker@gmail.com" className="text-cyan-400 underline">
                  e-posta gönderin
                </a>
                .
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-neutral-200"
                >
                  Ad Soyad
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-500 focus:border-cyan-400"
                  placeholder="Adınız Soyadınız"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-neutral-200"
                >
                  E-posta
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-500 focus:border-cyan-400"
                  placeholder="ornek@sirket.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-neutral-200"
                >
                  Proje Detayı
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full resize-none rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-500 focus:border-cyan-400"
                  placeholder="Projenizden kısaca bahsedin..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-cyan-300"
              >
                Mesaj Gönder
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
