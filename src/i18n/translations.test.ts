/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it } from 'vitest'

import { translations } from '@/i18n/translations'

/**
 * Test that every language has the same translation keys.
 * This ensures consistency across all languages.
 */
describe('translation keys consistency', () => {
  function getKeys(obj: any, prefix = ''): Set<string> {
    const keys = new Set<string>()
    
    if (obj === null || obj === undefined) {
      return keys
    }
    
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key
      
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        // Recursively get keys from nested objects
        const nestedKeys = getKeys(value, fullKey)
        for (const nestedKey of nestedKeys) {
          keys.add(nestedKey)
        }
      } else {
        // Add leaf key
        keys.add(fullKey)
      }
    }
    
    return keys
  }

  function compareKeys(obj1: any, obj2: any): boolean {
    const keys1 = getKeys(obj1)
    const keys2 = getKeys(obj2)
    
    if (keys1.size !== keys2.size) {
      return false
    }
    
    for (const key of keys1) {
      if (!keys2.has(key)) {
        return false
      }
    }
    
    return true
  }

  function compareTranslationStructure(section: string): void {
    const esObj = translations[section].es
    const enObj = translations[section].en
    
    expect(compareKeys(esObj, enObj)).toBe(true, `Structure mismatch in section '${section}'`)
  }

  it('should have the same translation keys across all languages for each section', () => {
    // Test each top-level section
    Object.keys(translations).forEach(section => {
      if (section === 'nav' || section === 'hero' || section === 'stats' || 
          section === 'educationStack' || section === 'services' || 
          section === 'toolbelt' || section === 'testimonials' || 
          section === 'contact' || section === 'contactChat' || 
          section === 'contactConversation' || section === 'footer') {
        compareTranslationStructure(section)
      }
    })
  })

  it('should have consistent structure across all sections', () => {
    // Test that all sections have the same structure between languages
    const sections = Object.keys(translations)
    
    for (const section of sections) {
      if (typeof translations[section] === 'object' && 
          translations[section] !== null && 
          !Array.isArray(translations[section])) {
        // Each section should have es and en properties
        expect(translations[section]).toHaveProperty('es')
        expect(translations[section]).toHaveProperty('en')
        
        // Compare the structure of both languages for this section
        const esObj = translations[section].es
        const enObj = translations[section].en
        
        expect(compareKeys(esObj, enObj)).toBe(true, `Structure mismatch in section '${section}'`)
      }
    }
  })

  it('should have skipLink in a11y section for both languages', () => {
    // Test that a11y.skipLink exists in both languages
    expect(translations.a11y.es).toHaveProperty('skipLink')
    expect(translations.a11y.en).toHaveProperty('skipLink')
    
    // Test the actual values
    expect(translations.a11y.es.skipLink).toBe('Saltar al contenido')
    expect(translations.a11y.en.skipLink).toBe('Skip to content')
  })
})