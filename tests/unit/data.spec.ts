import { describe, expect, it } from 'vitest'
import { BRAND_GROUPS } from '~/data/brands'
import { NATIVE_PROJECTS, WEB_PROJECTS } from '~/data/projects'
import { SOCIAL_LINKS } from '~/data/site'

describe('portfolio and brand data integrity', () => {
  it('has valid https URLs for every tech brand website (including Tailwind)', () => {
    const allBrands = BRAND_GROUPS.flatMap((group) => group.items)
    expect(allBrands.length).toBe(32)
    for (const brand of allBrands) {
      expect(() => new URL(brand.website)).not.toThrow()
      expect(brand.website).toMatch(/^https:\/\/[a-z0-9.-]+\//i)
    }
    const tailwind = allBrands.find((b) => b.name === 'tailwindcss')
    expect(tailwind?.website).toBe('https://tailwindcss.com/')
  })

  it('matches exact brand groups and counts from the brief', () => {
    expect(BRAND_GROUPS.map((g) => g.items.length)).toEqual([9, 8, 15])
  })

  it('has valid links or toast message for every project', () => {
    expect(WEB_PROJECTS).toHaveLength(4)
    expect(NATIVE_PROJECTS).toHaveLength(1)
    for (const project of [...WEB_PROJECTS, ...NATIVE_PROJECTS]) {
      expect(project.alt.length).toBeGreaterThan(0)
      expect(project.width).toBeGreaterThan(0)
      expect(project.height).toBeGreaterThan(0)
      if (project.link) {
        expect(project.link).toMatch(/^https:\/\//)
      }
      else {
        expect(project.toastMessage).toBeTruthy()
      }
    }
  })

  it('uses valid https URLs for all social links', () => {
    for (const url of Object.values(SOCIAL_LINKS)) {
      expect(url).toMatch(/^https:\/\//)
    }
  })
})
