import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/site'

type Props = {
  message?: string
  size?: 'md' | 'lg'
  className?: string
}

// The one primary action on the site: open a WhatsApp chat with ESH.
export function MessageButton({ message, size = 'md', className }: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target='_blank'
      rel='noopener noreferrer'
      className={cn(
        'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent font-medium text-on-accent shadow-[0_8px_24px_-10px_rgb(242_106_12/0.7)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[color-mix(in_srgb,var(--accent)_88%,white)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        size === 'md' ? 'h-11 px-5 text-sm' : 'h-14 px-7 text-base',
        className,
      )}
    >
      <WhatsappLogo
        weight='fill'
        className={size === 'md' ? 'size-[18px]' : 'size-5'}
        aria-hidden
      />
      Message us
    </a>
  )
}
