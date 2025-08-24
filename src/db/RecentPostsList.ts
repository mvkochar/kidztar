type TPost = {
    id: number
    image: string
    category: string
    title: string
    date: string
}

const RecentPostsList: TPost[] = [
    {
        id: 1,
        image: '/images/blog-recent/1.png',
        category: 'Education',
        title: 'The Ultimate Guide to Preparing Your Child for Kindergarten',
        date: '30 May 2024'
    },

    {
        id: 2,
        image: '/images/blog-recent/2.png',
        category: 'Music',
        title: 'The Importance of Music and Consistency in Toddler',
        date: '22 October 2024'
    },

    {
        id: 3,
        image: '/images/blog-recent/3.png',
        category: 'Socials',
        title: "10 Creative Ways to Encourage Your Toddler's Social Skills",
        date: '10 January 2024'
    },

    {
        id: 4,
        image: '/images/blog-recent/4.png',
        category: 'Education',
        title: "Exploring Kids Education Trends for New Parents 2024",
        date: '20 April 2024'
    },

    {
        id: 5,
        image: '/images/blog-recent/5.png',
        category: 'Parenting',
        title: "Toddler Early Education Tips for First-Time Parents",
        date: '04 May 2024'
    },

    {
        id: 6,
        image: '/images/blog-recent/6.png',
        category: 'Activities',
        title: "20 Ideas for Parents-Kids Activity: Art Crafting with Kids",
        date: '18 June 2024'
    },


]

export default RecentPostsList