import type { CatItem } from '@/types/index'

const BASE_URL = 'https://cataas.com'

export const usePictures = () => {

  const requestPictures = async (offset: number, limit: number): Promise<CatItem[]> => {
    return $fetch('/api/cats', {
      method: 'GET',
      baseURL: BASE_URL,
      params: {
        type: 'square',
        skip: offset,
        limit
      },
      default: () => []
    })
  }

  const getPictures = (offset: number, limit: number): Ref<CatItem[]> => {
    const { data } = useAsyncData<CatItem[]>(
      `cats`,
      () => requestPictures(offset, limit),
      { default: () => [] }
    )
    return data
  }

  const fetchPictures = (offset: number, limit: number): Promise<CatItem[]> => {
    return requestPictures(offset, limit)
  }

  return { getPictures, fetchPictures }
}
