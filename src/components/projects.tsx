import Image from 'next/image'
import { ArrowUpRight, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const PROJECTS = [
  {
    title: 'Kurumsal E-Ticaret Platformu',
    description:
      'Orta ölçekli bir perakende markası için uçtan uca, yüksek trafiğe dayanıklı e-ticaret altyapısı.',
    tags: ['Next.js', 'PostgreSQL', 'Stripe'],
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    upcoming: false,
    concept: true,
  },
  {
    title: 'Saha Ekibi Yönetim Uygulaması',
    description:
      'Saha ekiplerinin görev takibini ve raporlamasını gerçek zamanlı yürüten mobil uygulama.',
    tags: ['React Native', 'Node.js', 'Bulut'],
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
    upcoming: false,
    concept: true,
  },
  {
    title: 'Mercan Randevu Sistemi',
    description:
      'Hizmet işletmeleri için geliştirdiğimiz, takvim entegrasyonlu online randevu ve rezervasyon platformu.',
    tags: ['Next.js', 'Backend API', 'Otomasyon'],
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    upcoming: true,
    concept: false,
  },
] as const

export function Projects() {
  return (
    <section
      id="projeler"
      aria-labelledby="projeler-baslik"
      className="bg-black px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Projelerimiz
          </span>
          <h2
            id="projeler-baslik"
            className="mt-3 text-3xl font-bold text-white sm:text-4xl"
          >
            Konsept çalışmalarımız ve yaklaşan ürünümüz
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <Card
              key={project.title}
              className="group gap-0 overflow-hidden border-white/10 bg-white/[0.03] p-0"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {project.concept && (
                  <span className="absolute top-3 right-3 inline-flex items-center rounded-full bg-black/80 px-2.5 py-1 text-xs font-semibold text-white">
                    Konsept Çalışma
                  </span>
                )}
                {project.upcoming && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-cyan-400 px-2.5 py-1 text-xs font-semibold text-black">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    Yakında
                  </span>
                )}
              </div>
              <CardHeader className="p-6 pb-0">
                <h3 className="text-lg font-semibold text-white">
                  {project.title}
                </h3>
              </CardHeader>
              <CardContent className="p-6 pt-3">
                <p className="text-sm text-neutral-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="border-white/15 text-neutral-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#iletisim"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Projeniz için birlikte çalışalım
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
