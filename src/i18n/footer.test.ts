import { describe, expect, it } from 'vitest'

import { translations } from '@/i18n/translations'

describe('footer copy', () => {
  it('does not contain any 4-digit year in footer.copy', () => {
    const esCopy = translations.footer.es.copy
    const enCopy = translations.footer.en.copy
    
    // Check that neither string contains a 4-digit year pattern (2000-2999)
    expect(esCopy).not.toMatch(/\b(20|21|22|23|24|25|26|27|28|29)\d{2}\b/)
    expect(enCopy).not.toMatch(/\b(20|21|22|23|24|25|26|27|28|29)\d{2}\b/)
  })
})