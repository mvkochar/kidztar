import { Link } from 'react-router-dom'
import './css/Blog.css'
import RecentPostsList from '../db/RecentPostsList'
import { BlogItem } from '../components'

const Blog = () => {
    return (
        <>
            <main className='blog-main'>
                <div className="page-bredcrumbs d-f">
                    <Link to="/" className="prev-page">Home</Link>
                    <p>/</p>
                    <p className="current-page">Blog</p>
                </div>
                <h1 className="classes-main-title">Kindergarten Blog</h1>
            </main>
            <section className='blog-article d-f'>
                <button className='btn-clear d-b'>
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="48" height="48" rx="24" fill="#222443" />
                        <path d="M19.5 24C19.5 23.8082 19.5733 23.6162 19.7197 23.4698L27.2197 15.9698C27.5128 15.6767 27.9873 15.6767 28.2802 15.9698C28.5731 16.2628 28.5733 16.7374 28.2802 17.0303L21.3105 24L28.2802 30.9698C28.5733 31.2628 28.5733 31.7374 28.2802 32.0303C27.9871 32.3231 27.5126 32.3233 27.2197 32.0303L19.7197 24.5303C19.5733 24.3838 19.5 24.1918 19.5 24Z" fill="white" />
                    </svg>
                </button>
                <div>
                    <div><img src="images/blog-article.png" alt="blog-article" /></div>
                    <h4 className="blog-article-title">Exploring Early Education Trends for New Parents 2024</h4>
                    <div className="blog-article-about d-f">
                        <p>Rowana Atkinson</p>
                        <p>/</p>
                        <p>20 April 2024</p>
                    </div>
                </div>
                <button className='btn-clear d-b'>
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="48" height="48" rx="24" transform="matrix(-1 0 0 1 48 0)" fill="#222443" />
                        <path d="M28.5 24C28.5 23.8082 28.4267 23.6162 28.2803 23.4698L20.7803 15.9698C20.4872 15.6767 20.0127 15.6767 19.7198 15.9698C19.4269 16.2628 19.4267 16.7374 19.7198 17.0303L26.6895 24L19.7198 30.9698C19.4267 31.2628 19.4267 31.7374 19.7198 32.0303C20.0129 32.3231 20.4874 32.3233 20.7803 32.0303L28.2803 24.5303C28.4267 24.3838 28.5 24.1918 28.5 24Z" fill="white" />
                    </svg>
                </button>
            </section>
            <section className='blog-featured'>
                <div className="d-f jc-sb">
                    <h2 className="blog-featured-title">Featured articles</h2>
                    <div className="blog-featured-actions d-f">
                        <button className='btn-clear d-b'>
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="48" height="48" rx="24" fill="white" />
                                <path d="M19.5 24C19.5 23.8082 19.5733 23.6162 19.7197 23.4697L27.2197 15.9697C27.5128 15.6767 27.9873 15.6767 28.2802 15.9697C28.5731 16.2628 28.5733 16.7374 28.2802 17.0302L21.3105 24L28.2802 30.9697C28.5733 31.2628 28.5733 31.7374 28.2802 32.0302C27.9871 32.3231 27.5126 32.3233 27.2197 32.0302L19.7197 24.5302C19.5733 24.3838 19.5 24.1918 19.5 24Z" fill="#222443" />
                            </svg>
                        </button>
                        <button className='btn-clear d-b'>
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="48" height="48" rx="24" transform="matrix(-1 0 0 1 48 0)" fill="#222443" />
                                <path d="M28.5 24C28.5 23.8082 28.4267 23.6162 28.2803 23.4697L20.7803 15.9697C20.4872 15.6767 20.0127 15.6767 19.7198 15.9697C19.4269 16.2628 19.4267 16.7374 19.7198 17.0302L26.6895 24L19.7198 30.9697C19.4267 31.2628 19.4267 31.7374 19.7198 32.0302C20.0129 32.3231 20.4874 32.3233 20.7803 32.0302L28.2803 24.5302C28.4267 24.3838 28.5 24.1918 28.5 24Z" fill="white" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="blog-featurd-box d-f jc-sb">
                    <div className="blog-featured-item">
                        <div><img src="/images/blog-featured1.png" alt="blog-featured1" /></div>
                        <div className="featured-item-content d-f">
                            <div className="featured-item-date">
                                <h5 className="featured-item-day">20</h5>
                                <p className="featured-item-month">Apr</p>
                            </div>
                            <div>
                                <h5 className="featured-item-title">
                                    Exploring Current Kids Education Trends
                                    for New Parents 2024
                                </h5>
                                <p className="featured-item-author">Olivia Wilson</p>
                            </div>
                        </div>
                    </div>
                    <div className="blog-featured-item">
                        <div><img src="/images/blog-featured2.png" alt="blog-featured2" /></div>
                        <div className="featured-item-content d-f">
                            <div className="featured-item-date">
                                <h5 className="featured-item-day">18</h5>
                                <p className="featured-item-month">Jun</p>
                            </div>
                            <div>
                                <h5 className="featured-item-title">
                                    20 Ideas for Creative Parents-Kids
                                    Activity: Crafting with Kids
                                </h5>
                                <p className="featured-item-author">Jonathan Roberts</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="blog-recent">
                <div className="d-f jc-sb">
                    <h2 className="blog-recent-title">Recent articles</h2>
                    <a href="" className="blog-recent-see">See All Articles</a>
                </div>
                <div className="blog-recent-box d-f jc-sb">
                    {
                        RecentPostsList.map((post) => {
                            return (
                                <BlogItem
                                    key={`blog-recent${post.id}`}
                                    {...post}
                                />
                            )
                        })
                    }
                </div>
            </div>
            <section className='blog-cta'>
                <h2 className="blog-cta-title">Ready to give your child a head start?</h2>
                <a href="" className="blog-cta-link">Enroll Now</a>
            </section>
        </>
    )
}

export default Blog