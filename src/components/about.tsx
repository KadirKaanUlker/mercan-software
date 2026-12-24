import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const EXPERTISE = [
  'Web ve mobil uygulama mimarisi',
  'Bulut altyapısı ve DevOps',
  'Ürün stratejisi ve danışmanlık',
  'Ekip liderliği ve proje yönetimi',
]

const STACK = ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS']

export function About() {
  return (
    <section
      id="hakkimizda"
      aria-labelledby="hakkimizda-baslik"
      className="bg-black px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Compact photo + name pairing for phones/tablets; the full showcase layout below takes over at lg */}
        <div className="mb-8 flex items-center gap-4 lg:hidden">
          <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:h-32 sm:w-28">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH}/founder-photo.jpg`}
              alt="Kadir Kaan Ülker, Mercan Software Kurucu ve CEO'su, bir konferansta sunum yaparken"
              fill
              sizes="140px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-base font-semibold text-white">Kadir Kaan Ülker</p>
            <p className="text-sm text-neutral-400">Kurucu &amp; CEO, Mercan Software</p>
          </div>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="relative mx-auto hidden w-full max-w-md lg:block">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH}/founder-photo.jpg`}
                alt="Kadir Kaan Ülker, Mercan Software Kurucu ve CEO'su, bir konferansta sunum yaparken"
                width={1100}
                height={1321}
                className="h-full w-full object-cover"
                priority={false}
              />
            </div>
            <div className="absolute -bottom-6 left-1/2 w-[calc(100%-2rem)] -translate-x-1/2 rounded-2xl border border-white/10 bg-neutral-900/90 px-6 py-4 text-center backdrop-blur">
              <p className="text-sm font-semibold text-white">Kadir Kaan Ülker</p>
              <p className="text-xs text-neutral-400">Kurucu &amp; CEO, Mercan Software</p>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              Hakkımızda
            </span>
            <h2
              id="hakkimizda-baslik"
              className="mt-3 text-3xl font-bold text-white sm:text-4xl"
            >
              Yazılımı işinizin büyüme motoruna dönüştürüyoruz
            </h2>
            <p className="mt-6 text-neutral-300">
              Mercan Software, kurucusu Kadir Kaan Ülker liderliğinde kurulmuş
              butik bir yazılım şirketidir. Küçük ve orta ölçekli işletmelerden
              girişimlere kadar farklı ölçekteki müşterilerimize; fikirden
              üretime kadar tüm süreçte uçtan uca yazılım geliştirme ve
              danışmanlık hizmeti sunuyoruz.
            </p>
            <p className="mt-4 text-neutral-300">
              Amacımız sadece kod yazmak değil; iş hedeflerinizi anlayan,
              ölçeklenebilir ve sürdürülebilir dijital ürünler tasarlamak.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {EXPERTISE.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-neutral-200">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Çalıştığımız teknolojiler
              </p>
              <div className="flex flex-wrap gap-2">
                {STACK.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="border border-white/10 bg-white/5 text-neutral-200"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
