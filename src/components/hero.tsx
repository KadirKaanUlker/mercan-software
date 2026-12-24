import { ArrowRight, BadgeCheck } from 'lucide-react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Spotlight } from '@/components/ui/spotlight'
import { SplineScene } from '@/components/ui/splite'

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Giriş"
      className="relative bg-black px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl">
        <Card className="relative h-[640px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/[0.96] p-0 md:h-[600px]">
          {/* Full-bleed 3D scene: mouse-look tracking works anywhere over the card, not just a corner */}
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="h-full w-full"
            />
          </div>

          {/* Legibility scrim over the 3D scene, kept below the text layer */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black via-black/75 to-black/10 md:via-black/55 md:to-transparent" />

          {/* Soft light that follows the cursor, above the scene + scrim so it's actually visible */}
          <Spotlight className="z-20 -top-40 left-0 md:-top-20 md:left-60" />

          <div className="pointer-events-none relative z-30 flex h-full flex-col justify-center p-8 sm:p-10 md:max-w-xl md:p-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300">
              <BadgeCheck className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              Kurucu &amp; CEO: Kadir Kaan Ülker
            </span>

            <h1 className="mt-6 bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl md:text-[3.25rem] md:leading-[1.15]">
              Fikirlerinizi Ölçeklenebilir Yazılımlara Dönüştürüyoruz
            </h1>

            <p className="mt-4 max-w-lg text-neutral-300">
              Mercan Software olarak; web, mobil ve bulut altyapısında uçtan uca
              yazılım geliştiriyor, markanızı dijitalde büyütecek ürünler tasarlıyoruz.
            </p>

            <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#iletisim"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-cyan-300"
              >
                Projemi Anlatayım
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#hizmetler"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Hizmetlerimizi İncele
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Yeni projelere açığım
              </span>
              <span className="text-xs text-neutral-500">
                Web &middot; Mobil &middot; Bulut &middot; UI/UX
              </span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
