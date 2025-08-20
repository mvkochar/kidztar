import classes from './BlogItem.module.css'

type BlogItemProps = {
    id: number
    image: string
    category: string
    title: string
    date: string
}

const BlogItem = ({image, category, title, date}:BlogItemProps) => {
  return (
    <div className={classes.blog_item}>
        <div className={classes.blog_item_main} style={{background: `url('${image}') no-repeat`}}>
            <p className={classes.blog_item_cat}>{category}</p>
        </div>
        <h5 className={classes.blog_item_title}>{title}</h5>
        <p className={classes.blog_item_date}>{date}</p>
    </div>
  )
}

export default BlogItem