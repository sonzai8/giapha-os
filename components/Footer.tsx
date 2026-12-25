'use client'

import { useI18n } from '@/lib/i18n/useI18n'

export interface FooterProps {
  className?: string
  showDisclaimer?: boolean
}

export default function Footer({
  className = '',
  showDisclaimer = false
}: FooterProps) {
  const { t } = useI18n()

  if (!showDisclaimer) return null

  return (
    <footer
      className={`py-8 text-center text-sm text-ink-muted ${className} print:hidden`}>
      <div className='mx-auto max-w-7xl px-4'>
        <p className='inline-block rounded-md bg-ink/5 px-3 py-1 text-sm text-ink-muted'>
          {t('footerDisclaimer')}
        </p>
      </div>
    </footer>
  )
}
