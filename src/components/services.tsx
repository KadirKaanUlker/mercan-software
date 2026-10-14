import {
  CalendarClock,
  Cloud,
  Code2,
  Database,
  Palette,
  Smartphone,
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

const SERVICES = [
  {
    icon: Code2,
    title: 'Web Geliştirme',
    description:
      'Kurumsal siteler, SaaS platformları ve yönetim panelleri için modern, hızlı ve SEO uyumlu web uygulamaları geliştiriyoruz.',
  },
  {
    icon: Smartphone,
    title: 'Mobil Uygulama',
    description:
      'iOS ve Android için tek kod tabanından çalışan performanslı, kullanıcı dostu mobil uygulamalar tasarlıyoruz.',
  },
  {
    icon: Cloud,
    title: 'Bulut & DevOps',
    description:
      'Ölçeklenebilir bulut altyapıları kurar, CI/CD süreçleriyle güvenilir ve otomatik dağıtım hatları oluştururuz.',
  },
  {
    icon: Palette,
    title: 'UI/UX Tasarım',
    description:
      'Marka kimliğinize uygun, kullanıcı deneyimini önceliklendiren arayüz ve etkileşim tasarımları üretiyoruz.',
  },
  {
    icon: Database,
    title: 'Backend & API',
    description:
      "Güvenli kimlik doğrulama, veri modelleme ve entegrasyonlarla sağlam backend servisleri ve API'ler inşa ediyoruz.",
  },
  {
    icon: CalendarClock,
    title: 'Randevu & Otomasyon Sistemleri',
    description:
      'İşletmenize özel online randevu, rezervasyon ve iş akışı otomasyon sistemleri geliştiriyoruz.',
  },
] as const

export function Services() {
  return (
    <section
      id="hizmetler"
      aria-labelledby="hizmetler-baslik"
      className="bg-neutral-950 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Hizmetlerimiz
          </span>
          <h2
            id="hizmetler-baslik"
            className="mt-3 text-3xl font-bold text-white sm:text-4xl"
          >
            İhtiyacınıza özel yazılım çözümleri
          </h2>
          <p className="mt-4 text-neutral-400">
            Fikir aşamasından canlıya alma ve sonrasına kadar yanınızdayız.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="border-white/10 bg-white/[0.03] p-0 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.06]"
            >
              <CardHeader className="p-6 pb-0">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/20">
                  <Icon className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
              </CardHeader>
              <CardContent className="p-6 pt-3">
                <p className="text-sm text-neutral-400">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
