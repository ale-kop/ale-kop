import { type Metadata } from 'next'
import Image from 'next/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { clients } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Clientes',
  description: 'Algumas das empresas e instituições que já atendi.',
}

export default function Clients() {
  return (
    <SimpleLayout
      title="Empresas e instituições que já atendi."
      intro="De institutos de pesquisa a empresas de tecnologia, leilões e design de interiores: em cada caso, o trabalho foi deixar claro o que precisava ser entendido e feito."
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
      >
        {clients.map((client) => (
          <Card as="li" key={client.name}>
            <div className="relative z-10 flex h-20 w-full items-center justify-center rounded-2xl bg-white p-3 shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:ring-0">
              <Image
                src={client.logo}
                alt={client.name}
                className="max-h-14 w-auto object-contain"
                unoptimized
              />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              {client.name}
            </h2>
            <Card.Description>{client.sector}</Card.Description>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
