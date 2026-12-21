import { toValue, type MaybeRefOrGetter } from 'vue'

import type { PublishedServiceTerm } from '@elinea/sdk/ecommerce/contracts/service-terms'

export type ServiceTermsDocument = Pick<PublishedServiceTerm, 'id' | 'version' | 'title' | 'content' | 'sha256' | 'published_at'>

export const useServiceTerms = (version: MaybeRefOrGetter<string> = '') => {
  const api = usePublicCommerceApi()
  const selectedVersion = computed(() => toValue(version))
  const result = useAsyncData<{ data: ServiceTermsDocument }>(
    () => `service-terms:${selectedVersion.value || 'current'}`,
    () => api.serviceTerms.current(selectedVersion.value),
    { server: false },
  )
  return { document: computed(() => result.data.value?.data ?? null), pending: result.pending, error: result.error, refresh: result.refresh }
}
