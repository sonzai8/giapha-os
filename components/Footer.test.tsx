import { describe, expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

import Footer from '@/components/Footer'
import { interpolate } from '@/lib/i18n/interpolate'
import { messages } from '@/lib/i18n/messages'
import { I18nContext } from '@/lib/i18n/useI18n'

const noop = () => {}

function render(locale: 'vi' | 'en', showDisclaimer = false) {
  const dict = messages[locale]
  return renderToStaticMarkup(
    <I18nContext.Provider
      value={{
        locale,
        messages: dict,
        setLocale: noop,
        t: (key, values) => interpolate(dict[key], values)
      }}>
      <Footer showDisclaimer={showDisclaimer} />
    </I18nContext.Provider>
  )
}

describe('Footer', () => {
  test('renders nothing without disclaimer and omits author/UI credits', () => {
    for (const locale of ['vi', 'en'] as const) {
      expect(render(locale, false)).toBe('')
    }
  })

  test('renders disclaimer without author or UI kit links', () => {
    for (const locale of ['vi', 'en'] as const) {
      const html = render(locale, true)
      expect(html).toContain(messages[locale].footerDisclaimer)
      expect(html).not.toContain('homielab')
      expect(html).not.toContain('HomieLab')
      expect(html).not.toContain('Vietnam UI')
      expect(html).not.toContain('github.com')
    }
  })
})
