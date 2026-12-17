import { type ImageProps } from 'next/image'

import logoApta from '@/images/logos/logo-apta.webp'
import logoArysta from '@/images/logos/logo-arysta.webp'
import logoCapital from '@/images/logos/logo-capital-consultoria.webp'
import logoFundepag from '@/images/logos/logo-fundepag.webp'
import logoIac from '@/images/logos/logo-iac.webp'
import logoLider from '@/images/logos/logo-lider-leiloes.webp'
import logoMossebo from '@/images/logos/logo-mossebo.webp'
import logoTdg from '@/images/logos/logo-tdg.webp'

export const site = {
  name: 'Aleksandr Kopelevitch',
  shortName: 'Ale Kop',
  email: 'contato@alekop.com',
  social: {
    x: 'https://x.com/alekopcom',
    linkedin: 'https://linkedin.com/in/alekop',
  },
}

export interface Client {
  name: string
  sector: string
  logo: ImageProps['src']
}

export const clients: Array<Client> = [
  {
    name: 'TDG Informática',
    sector: 'Tecnologia e assistência técnica',
    logo: logoTdg,
  },
  { name: 'Arysta', sector: 'Agroquímica', logo: logoArysta },
  {
    name: 'Instituto Agronômico de Campinas',
    sector: 'Pesquisa agronômica',
    logo: logoIac,
  },
  { name: 'APTA SP', sector: 'Pesquisa em agronegócios', logo: logoApta },
  {
    name: 'Fundepag',
    sector: 'Fundação de apoio à pesquisa',
    logo: logoFundepag,
  },
  { name: 'Líder Leilões', sector: 'Leilões', logo: logoLider },
  { name: 'Capital Consultoria', sector: 'Consultoria', logo: logoCapital },
  {
    name: 'Mossebo Interior Design',
    sector: 'Design de interiores',
    logo: logoMossebo,
  },
]
