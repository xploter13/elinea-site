import { presentPlans, type Plan } from '~/data/plans'

export const usePublicPlans = () => {
  const api = usePublicCommerceApi()

  return useAsyncData<Plan[]>('public-plans', async () => {
    const response = await api.plans.list({ per_page: 100 })

    if (response.meta.last_page > 1) {
      throw new Error('Há mais planos do que a consulta pública retornou.')
    }

    return presentPlans(response.data)
  }, { server: false, default: () => [] })
}
