import { createEcommercePublicClient } from '@elinea/sdk/ecommerce'

export const usePublicCommerceApi = () => {
  const config = useRuntimeConfig()
  return createEcommercePublicClient({ baseUrl: config.public.apiBase })
}
