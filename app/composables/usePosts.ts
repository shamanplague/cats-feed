import type { CatItem, PostItem } from '@/types/index'

const BASE_URL = 'https://jsonplaceholder.typicode.com'
const CATS_BASE_URL = 'https://cataas.com'

export const usePosts = (aOffset: number, aLimit: number) => {

  let page: number = 0
  let offset: number = aOffset || 10
  let limit: number = aLimit || 10

  const posts = useState<PostItem[]>('posts', () => [])

  const requestPosts = async (): Promise<Omit<PostItem, 'img'>[]> => {
    return $fetch('/posts', {
      method: 'GET',
      baseURL: BASE_URL,
      params: {
        _start: page * offset,
        _limit: limit
      },
      default: () => []
    })
  }

  const getMappedPosts = async (offset: number, limit: number): Promise<PostItem[]> => {
    const { fetchPictures } = usePictures()

    const pictures: CatItem[] = await fetchPictures(page * offset, limit)

    const postsData: Omit<PostItem, 'img'>[] = await requestPosts()

    return postsData.map((item, index) => ({
      ...item,
      img: pictures?.[index] ? `${CATS_BASE_URL}/cat/${pictures[index].id}` : ''
    }))
  }

  const getPosts = async (): Promise<Ref<PostItem[]>> => {

    posts.value = await getMappedPosts(page * offset, limit)

    page++

    return posts
  }

  const fetchPosts = async (): Promise<Ref<PostItem[]>> => {
    const mappedPosts = await getMappedPosts(page * offset, limit)

    posts.value.push(...mappedPosts)

    page++

    return posts
  }

  return { getPosts, fetchPosts }
}
