import { describe, expect, it } from 'vitest'
import { BRAND_GROUPS } from '~/data/brands'
import { EXPERIENCE_TIMELINE, RESUME_SUMMARY } from '~/data/experience'
import {
  NATIVE_PROJECTS,
  OPEN_SOURCE_PROJECTS,
  WEB_PROJECTS,
} from '~/data/projects'
import { BOOKING_URL, SOCIAL_LINKS } from '~/data/site'

describe('portfolio, experience, and brand data integrity', () => {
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

  it('orders Veet first, removes Spasora, and updates portfolio stack to v2', () => {
    expect(WEB_PROJECTS).toHaveLength(3)
    expect(WEB_PROJECTS[0]?.id).toBe('veet')
    const allProjects = [
      ...WEB_PROJECTS,
      ...OPEN_SOURCE_PROJECTS,
      ...NATIVE_PROJECTS,
    ]
    for (const project of allProjects) {
      expect(project.name.toLowerCase()).not.toContain('spasora')
      expect(project.link ?? '').not.toContain('spasora')
      expect(project.description.length).toBeGreaterThan(0)
      if (project.link) {
        expect(project.link).toMatch(/^https:\/\//)
      }
      else {
        expect(project.toastMessage).toBeTruthy()
      }
    }
    const selfSite = WEB_PROJECTS.find((p) => p.id === 'kenjimmy')
    expect(selfSite?.techUsed).toContain('Nuxt Content')
    expect(selfSite?.techUsed).not.toContain('Storyblok')
  })

  it('includes the unofficial MyCover.ai Node.js SDK in Open Source with valid links', () => {
    expect(OPEN_SOURCE_PROJECTS).toHaveLength(1)
    const sdk = OPEN_SOURCE_PROJECTS[0]!
    expect(sdk.id).toBe('mca-nodejs-sdk')
    expect(sdk.badge).toBe('Unofficial')
    expect(sdk.secondaryLinks?.length).toBe(3)
    for (const link of sdk.secondaryLinks ?? []) {
      expect(link.href).toMatch(/^https:\/\//)
    }
    expect(sdk.description.toLowerCase()).not.toMatch(/\d+\s*(users|downloads)/)
  })

  it('lists verified resume experience without Spasora', () => {
    expect(RESUME_SUMMARY.length).toBeGreaterThan(0)
    expect(EXPERIENCE_TIMELINE).toHaveLength(5)
    expect(EXPERIENCE_TIMELINE[0]?.company).toBe('MyCover.ai')
    expect(EXPERIENCE_TIMELINE[0]?.period).toBe('January 2023 – Present')
    for (const role of EXPERIENCE_TIMELINE) {
      expect(role.company.toLowerCase()).not.toContain('spasora')
      expect(role.highlights.length).toBeGreaterThan(0)
    }
  })

  it('uses valid https URLs for social and booking links including x.com', () => {
    expect(SOCIAL_LINKS.x).toBe('https://x.com/glitzyken17')
    expect(BOOKING_URL).toMatch(/^https:\/\/cal\.com\//)
    for (const url of Object.values(SOCIAL_LINKS)) {
      expect(url).toMatch(/^https:\/\//)
    }
  })
})
