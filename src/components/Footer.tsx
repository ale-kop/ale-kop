import Link from 'next/link'

import { ContainerInner, ContainerOuter } from '@/components/Container'
import { LinkedInIcon, XIcon } from '@/components/SocialIcons'
import { site } from '@/lib/site'

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-teal-500 dark:fill-zinc-400 dark:group-hover:fill-teal-400" />
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-zinc-100 pt-10 pb-16 dark:border-zinc-700/40">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex gap-6">
                <SocialLink
                  href={site.social.linkedin}
                  aria-label="Siga no LinkedIn"
                  icon={LinkedInIcon}
                />
                <SocialLink
                  href={site.social.x}
                  aria-label="Siga no X"
                  icon={XIcon}
                />
              </div>
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                &copy; {new Date().getFullYear()} Aleksandr Kopelevitch. Todos
                os direitos reservados.
              </p>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
