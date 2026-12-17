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
    default: 'Ale Kop · IA, Comunicação e Integração',
  },
  description:
    'Sou Aleksandr Kopelevitch (Ale Kop). Atendo empresas usando IA para deixar a tecnologia mais acessível no seu dia a dia. Também gosto de comportamento humano e comunicação.',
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
