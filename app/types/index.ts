export type CatItem = {
    createdAt: string,
    id: string
    mimetype: string
    tags: String[]
}

export type PostItem = {
    id: number,
    title: string,
    body: string,
    userId: number,
    img: string
}
