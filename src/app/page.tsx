import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { PhotoDeck } from '@/components/PhotoDeck'
import { LinkedInIcon, XIcon } from '@/components/SocialIcons'
import image1 from '@/images/photos/image-1.webp'
import image2 from '@/images/photos/image-2.webp'
import image3 from '@/images/photos/image-3.webp'
import image4 from '@/images/photos/image-4.webp'
import image5 from '@/images/photos/image-5.webp'
import image6 from '@/images/photos/image-6.webp'
import image7 from '@/images/photos/image-7.webp'
import image8 from '@/images/photos/image-8.webp'
import image9 from '@/images/photos/image-9.webp'
import { type Client, clients, site } from '@/lib/site'

// Ordem do baralho: a primeira fica em cima.
const photos = [
  { src: image1, alt: 'Mesa com pastas, anotações e celular' },
  { src: image3, alt: 'Diagrama de integração de sistemas desenhado a lápis' },
  { src: image4, alt: 'Conversa no celular ao lado de um checklist' },
  { src: image6, alt: 'Proposta comercial impressa com anotações' },
  { src: image7, alt: 'Caderno com rascunhos riscados até sobrar o essencial' },
  { src: image8, alt: 'Fluxograma de post-its na parede' },
  { src: image2, alt: 'Fichário de fichas organizado' },
  { src: image5, alt: 'Quadro de tarefas com post-its' },
  { src: image9, alt: 'Pastas de arquivo organizadas na prateleira' },
]

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ClientItem({ client }: { client: Client }) {
  return (
    <li className="flex items-center gap-4">
      <div className="flex h-10 w-20 flex-none items-center justify-center rounded-lg bg-white px-1.5 shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:ring-0">
        <Image
          src={client.logo}
          alt=""
          className="max-h-8 w-auto object-contain"
          unoptimized
        />
      </div>
      <dl className="flex flex-auto flex-col">
        <dt className="sr-only">Nome</dt>
        <dd className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {client.name}
        </dd>
        <dt className="sr-only">Descrição</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {client.sector}
        </dd>
      </dl>
    </li>
  )
}

function Clients() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Alguns clientes e projetos</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {clients.map((client) => (
          <ClientItem key={client.name} client={client} />
        ))}
      </ol>
    </div>
  )
}

// Dados estruturados (schema.org) para o Google entender quem é a pessoa.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.shortName,
  url: 'https://alekop.com/',
  image: 'https://alekop.com/opengraph-image.jpg',
  email: `mailto:${site.email}`,
  sameAs: [site.social.linkedin, site.social.x],
  worksFor: {
    '@type': 'Organization',
    name: 'AKOP',
    url: 'https://akop.com.br',
  },
  knowsAbout: [
    'Inteligência artificial',
    'Comunicação',
    'Comportamento humano',
    'Integração de sistemas',
    'Processos',
    'SEO',
    'Posicionamento',
  ],
}

export default function Home() {
  return (
    <Container className="mt-16 sm:mt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <PhotoDeck photos={photos} />
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Sou Aleksandr Kopelevitch, o Ale Kop. Comunicar é garantir que a
            mensagem foi entendida.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              Há mais de 20 anos atendo empresas e pessoas com planos de
              comunicação entre equipes e lideranças, campanhas de SEO,
              posicionamento e desenvolvimento de produtos.
            </p>
            <p>
              Comunicar é a habilidade de deixar claro o que precisa ser
              entendido e feito. Muitos pensam que comunicam bem, mas a
              realidade é diferente: falar e escrever pouco, de forma objetiva,
              é raro tanto na vida profissional quanto na pessoal. Felizmente, é
              uma habilidade que se treina e se aperfeiçoa.
            </p>
            <p>
              No mesmo período, integrei sistemas em empresas de todos os
              tamanhos, com Digibee, SAP, filas e bancos de dados, e vendi e
              escrevi muitas propostas. Por isso entendo o negócio antes de
              entender a tecnologia.
            </p>
            <p>
              Hoje, pela AKOP, junto as duas coisas. Conversas no WhatsApp,
              planilhas, pastas no Drive e o que está na cabeça das pessoas
              viram registro, processo e ação, sem trocar os sistemas que a
              empresa já usa. A regra vem antes da IA: a automação faz só o que
              foi combinado, com confirmação e registro de tudo.
            </p>
          </div>
        </div>
        <div className="space-y-16 lg:pl-20">
          <ul role="list">
            <SocialLink href={site.social.linkedin} icon={LinkedInIcon}>
              Siga no LinkedIn
            </SocialLink>
            <SocialLink href={site.social.x} icon={XIcon} className="mt-4">
              Siga no X
            </SocialLink>
            <SocialLink
              href={`mailto:${site.email}`}
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              {site.email}
            </SocialLink>
          </ul>
          <Clients />
        </div>
      </div>
    </Container>
  )
}
