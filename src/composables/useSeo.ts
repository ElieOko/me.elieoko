import { onMounted } from 'vue'
import { jsonLd, seo, SITE_URL } from '@/data/seo'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export const useSeo = () => {
  onMounted(() => {
    document.documentElement.lang = seo.language
    document.title = seo.titleTemplate

    upsertMeta('name', 'description', seo.description)
    upsertMeta('name', 'keywords', seo.keywords)
    upsertMeta('name', 'author', seo.author)
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large')
    upsertLink('canonical', `${SITE_URL}/`)

    upsertMeta('property', 'og:title', seo.titleTemplate)
    upsertMeta('property', 'og:description', seo.description)
    upsertMeta('property', 'og:url', `${SITE_URL}/`)
    upsertMeta('property', 'og:image', seo.image)

    upsertMeta('name', 'twitter:title', seo.titleTemplate)
    upsertMeta('name', 'twitter:description', seo.description)
    upsertMeta('name', 'twitter:image', seo.image)

    const existing = document.getElementById('seo-jsonld') as HTMLScriptElement | null
    const script = existing ?? document.createElement('script')
    script.id = 'seo-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    if (!existing) document.head.appendChild(script)
  })
}
