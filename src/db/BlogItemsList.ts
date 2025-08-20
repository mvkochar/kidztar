type TPost = {
    id: number
    image: string
    category: string
    title: string
    date: string
}

const BlogItemsList: TPost[] = [
    {
        id: 1,
        image: '/images/blog/1.png',
        category: 'Education',
        title: 'Exploring Kids Education Trends for New Parents 2024',
        date: '20 April 2024'
    },

    {
        id: 2,
        image: '/images/blog/2.png',
        category: 'Parenting',
        title: 'Toddler Early Education Tips for First-Time Parents',
        date: '04 May 2024'
    },

    {
        id: 3,
        image: '/images/blog/3.png',
        category: 'Activities',
        title: '20 Ideas for Parents-Kids Activity: Art Crafting with Kids',
        date: '18 June 2024'
    },

]

export default BlogItemsList