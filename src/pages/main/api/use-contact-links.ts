import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@shared/constants'
import { fetchForwardLinks } from './fetch-forward-links'

// Shown until (or instead of) the remote list from the Google Apps Script
const defaultLinks = [
  { label: 'email', href: 'mailto:nevvord@gmail.com' },
  { label: 'github', href: 'https://github.com/nevvord' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/nevvord/' },
  { label: 'telegram', href: 'https://t.me/nevvord' },
]

export function useContactLinks() {
  const { data } = useQuery({
    queryKey: [queryKeys.forwardLinks],
    queryFn: fetchForwardLinks,
    initialData: defaultLinks,
  })

  return data ?? defaultLinks
}

export function displayHref(href: string) {
  return href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
