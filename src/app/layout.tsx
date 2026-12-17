import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://alekop.com',
  ),
  title: {
    template: '%s - Ale Kop',
    default:
      'Aleksandr Kopelevitch (Ale Kop) - Comunicação, sistemas e processos',
  },
  description:
    'Sou Aleksandr Kopelevitch, o Ale Kop. Há mais de 20 anos atendo empresas e pessoas com comunicação, integração de sistemas, posicionamento e produtos.',
  alternates: { canonical: '/' },
  authors: [{ name: 'Aleksandr Kopelevitch', url: '/' }],
  openGraph: {
    type: 'profile',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Ale Kop',
    firstName: 'Aleksandr',
    lastName: 'Kopelevitch',
  },
  twitter: { card: 'summary_large_image', creator: '@alekopcom' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
