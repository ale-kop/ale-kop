import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { LinkedInIcon, XIcon } from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'
import { site } from '@/lib/site'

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

export const metadata: Metadata = {
  title: 'Sobre',
  description:
    'Sou Aleksandr Kopelevitch, o Ale Kop. Há mais de 20 anos ajudo empresas e pessoas a comunicar melhor e a organizar o que sabem.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt="Aleksandr Kopelevitch"
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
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
        <div className="lg:pl-20">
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
        </div>
      </div>
    </Container>
  )
}
