import { createServerSupabaseClient } from '@/lib/supabase/server'
import yeniRotalar from '@/data/yeni-rotalar.json'

// Veritabanındaki bölgeler + kod içindeki yeni rota sayfaları (2026-12-21).
// Supabase paneline erişim olmadığı için yeni sayfalar ve düzeltmeler burada.

import type { Region } from '@/lib/types'
export type { Region }

// Eski adres -> yeni adres (next.config.js'te 301 de var)
export const SLUG_DEGISIM: Record<string, string> = {
  'kucuk-nakliye': 'ankara-adiyaman-parca-nakliye',
}

const DUZELTMELER: Record<string, { name?: [string, string][]; content?: [string, string][] }> = {
  'ankara-istanbul-parca-nakliye': {
    content: [
      ['Ankara Edirne Parça Eşya Taşıma ve Şehirler Arası Nakliye Hizmetleri', 'Ankara İstanbul Parça Eşya Taşıma ve Şehirler Arası Nakliye Hizmetleri'],
      ['Ankara’dan Edirne iline', 'Ankara’dan İstanbul iline'],
    ],
  },
  'ankara-erzurum-parca-nakliye': { content: [['Ankara’dan Elazığ iline', 'Ankara’dan Erzurum iline']] },
  'ankara-elazig-parca-nakliye': { content: [['Elzığ', 'Elazığ']] },
  'ankara-bingol-parca-nakliye': { name: [['Bingö ', 'Bingöl ']] },
}

function duzelt(r: Region): Region {
  const slug = SLUG_DEGISIM[r.slug] || r.slug
  const d = DUZELTMELER[slug]
  let { name, content } = r
  d?.name?.forEach(([a, b]) => { name = name.split(a).join(b) })
  d?.content?.forEach(([a, b]) => { if (content) content = content.split(a).join(b) })
  return { ...r, slug, name, content }
}

export async function getAllRegions(onlyActive = true): Promise<Region[]> {
  const supabase = createServerSupabaseClient()
  let q = supabase.from('regions').select('*').order('sort_order')
  if (onlyActive) q = q.eq('is_active', true)
  const { data } = await q
  const db = ((data || []) as Region[]).map(duzelt)
  const dbSlugs = new Set(db.map((r) => r.slug))
  const yerel = (yeniRotalar as Region[]).filter((r) => !dbSlugs.has(r.slug))
  return [...db, ...yerel]
}

export async function getRegion(slug: string): Promise<Region | null> {
  const all = await getAllRegions(false)
  return all.find((r) => r.slug === slug) || null
}
