import { BlogItem, ClassCard, FaqItem } from '../components'
import BlogItemsList from '../db/BlogItemsList'
import ClassesList from '../db/ClassesList'
import FaqItemsList from '../db/FaqItemsList'
import './css/Home.css'

const Home = () => {
  return (
    <>
      <main className='home-main'>
        <h1 className="home-main-title">
          Unleash Creativity, Foster Growth, Build Friendships
        </h1>
        <div className="home-main-actions d-f">
          <a href="" className="home-main-join">Join Now</a>
          <div className="home-main-view d-f align-center">
            <a href="" className="d-b"><img src="/images/play.png" alt="Play" /></a>
            <p className="view-name">View Our School</p>
          </div>
        </div>
      </main>
      <section className='home-about d-f align-center'>
        <div>
          <h2 className="home-about-title">Explore and grow with Kidztar</h2>
          <p className="home-about-desc">
            We provide a vibrant and nurturing environment for young learners
            to explore and grow through personalized attention and innovative methods.
          </p>
          <a href="" className="home-about-more">Learn More</a>
        </div>
        <div><img src="/images/home-about.png" alt="home-about" /></div>
      </section>
      <section className='home-classes'>
        <h2 className="home-classes-title">Discover our professional classes</h2>
        <div className="home-classes-box d-f">
          {
            ClassesList.filter((elem) => elem.id > 3 && elem.id < 7).map((cl) => {
              return (
                <ClassCard
                  key={`featuredClass${cl.id}`}
                  {...cl}
                  bgColor='var(--white)'
                />
              )
            })
          }
        </div>
        <div className="home-classes-pages d-f">
          <div className="ellipse"></div>
          <div className="ellipse ellipse__active"></div>
          <div className="ellipse"></div>
        </div>
      </section>
      <section className='home-gallery'>
        <h2 className="home-gallery-title">Capturing moments of joy and learning</h2>
        <div className="home-gallery-pic"><img src="/images/home-gallery.png" alt="home-gallery" /></div>
      </section>
      <div className="home-stats d-f">
        <dl>
          <dt>100+</dt>
          <dd>Kids & Students</dd>
        </dl>
        <dl>
          <dt>20</dt>
          <dd>Expert Teachers</dd>
        </dl>
        <dl>
          <dt>10+</dt>
          <dd>Years of Experience</dd>
        </dl>
        <dl>
          <dt>95%</dt>
          <dd>Parents Satisfaction</dd>
        </dl>
      </div>
      <section className="home-values d-f">
        <div className="home-values-box d-f">
          <div className="home-values-item">
            <div><img src="/images/values1.png" alt="values1" /></div>
            <h5 className="values-item-title">Community</h5>
            <p className="values-item-desc">
              Building a supportive and
              inclusive community.
            </p>
          </div>
          <div className="home-values-item">
            <div><img src="/images/values2.png" alt="values2" /></div>
            <h5 className="values-item-title">Respect</h5>
            <p className="values-item-desc">
              Teaching respect for oneself and other children.
            </p>
          </div>
          <div className="home-values-item">
            <div><img src="/images/values3.png" alt="values3" /></div>
            <h5 className="values-item-title">Creativity</h5>
            <p className="values-item-desc">
              Encouraging creative expression and innovation.
            </p>
          </div>
          <div className="home-values-item">
            <div><img src="/images/values4.png" alt="values4" /></div>
            <h5 className="values-item-title">Growth</h5>
            <p className="values-item-desc">
              Promoting personal growth and knowledge learning.
            </p>
          </div>
        </div>
        <div className="home-values-info">
          <div><img src="/images/vector1.png" alt="vector1" /></div>
          <h2 className="home-values-title">What we believe in Kidztar</h2>
          <p className="home-values-desc">
            Discover how our kindergarten fosters a love
            for learning through innovative education that
            builds a strong foundation for future success
            by nurturing each child's unique potential and creativity.
          </p>
        </div>
      </section>
      <section className='home-testimonial'>
        <h2 className="home-testimonial-title">What parents say about their kids classes</h2>
        <div className="home-testimonial-box d-f">
          <div className="home-testimonial-item">
            <p className="testimonial-item-desc">
              Enrolling our daughter at Kidztar was the best decision we could have made.
              The staff's dedication and the enriching programs have exceeded our expectations.
            </p>
            <div className="testimonial-item-author d-f align-center">
              <div><img src="/images/testimonial-author1.png" alt="testiminial-author1" /></div>
              <div>
                <h6 className="author-name">Emily Riddiks</h6>
                <p className="author-pos">Mom of Regina Riddiks</p>
              </div>
            </div>
          </div>
          <div className="home-testimonial-item">
            <p className="testimonial-item-desc">
              Kidztar is a community where children thrive. The nurturing environment
              and excellent teachers have made a significant difference in our son's development.
            </p>
            <div className="testimonial-item-author d-f align-center">
              <div><img src="/images/testimonial-author2.png" alt="testiminial-author2" /></div>
              <div>
                <h6 className="author-name">John Delmas</h6>
                <p className="author-pos">Dad of Nick Delmas</p>
              </div>
            </div>
          </div>
          <div className="home-testimonial-item">
            <p className="testimonial-item-desc">
              Our child refers to Kidztar as their second home.
              They are always excited about school activities
              and have made great friends. We are grateful
              for such a supportive place.
            </p>
            <div className="testimonial-item-author d-f align-center">
              <div><img src="/images/testimonial-author3.png" alt="testiminial-author3" /></div>
              <div>
                <h6 className="author-name">Linda Sailman</h6>
                <p className="author-pos">Mom of Rachel Sailman</p>
              </div>
            </div>
          </div>
        </div>
        <div className="home-testimonial-pages d-f align-center">
          <button className='pages-btn'><img src="/images/arrow-left.png" alt="arrow-left" /></button>
          <div className="pages-nums d-f">
            <h4 className="pages-num">1</h4>
            <h4 className="pages-num pages-num__active">2</h4>
            <h4 className="pages-num">3</h4>
          </div>
          <button className='pages-btn'><img src="/images/arrow-right.png" alt="arrow-right" /></button>
        </div>
      </section>
      <section className="home-faq d-f">
        <div>
          <div><img src="/images/bee.png" alt="Bee" /></div>
          <h2 className="home-faq-title">Answers for Questions</h2>
          <a href="" className="home-faq-ask">Ask A Question</a>
        </div>
        <div className="home-faq-content d-f">
          {
            FaqItemsList.map((faq) => {
              return (
                <FaqItem
                  key={`faq${faq.id}`}
                  {...faq}
                />
              )
            })
          }
        </div>
      </section>
      <section className='home-events d-f jc-sb'>
        <div>
          <p className="home-events-above">Events</p>
          <h2 className="home-events-title">Summer Fun Day</h2>
          <p className="home-events-desc">
            Celebrate the start of summer with us!
            Enjoy a day filled with laughter, play,
            and spirit with fun outdoor activities.
          </p>
          <div className="home-events-info d-f">
            <dl>
              <dt>Date</dt>
              <dd>15 June 2024</dd>
            </dl>
            <div className="divider"></div>
            <dl>
              <dt>Time</dt>
              <dd>10:00 - 12:00 AM</dd>
            </dl>
          </div>
        </div>
        <div className="home-events-photo">
          <div className="d-f jc-sb">
            <button className='btn-clear d-b'>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="24" fill="white" />
                <path d="M19.5 24C19.5 23.8082 19.5733 23.6162 19.7197 23.4698L27.2197 15.9698C27.5128 15.6767 27.9873 15.6767 28.2802 15.9698C28.5731 16.2629 28.5733 16.7374 28.2802 17.0303L21.3105 24L28.2802 30.9698C28.5733 31.2629 28.5733 31.7374 28.2802 32.0303C27.9871 32.3232 27.5126 32.3234 27.2197 32.0303L19.7197 24.5303C19.5733 24.3839 19.5 24.1919 19.5 24Z" fill="#222443" />
              </svg>
            </button>
            <button className='btn-clear d-b'>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="24" transform="matrix(-1 0 0 1 48 0)" fill="white" />
                <path d="M28.5 24C28.5 23.8082 28.4267 23.6162 28.2803 23.4698L20.7803 15.9698C20.4872 15.6767 20.0127 15.6767 19.7198 15.9698C19.4269 16.2629 19.4267 16.7374 19.7198 17.0303L26.6895 24L19.7198 30.9698C19.4267 31.2629 19.4267 31.7374 19.7198 32.0303C20.0129 32.3232 20.4874 32.3234 20.7803 32.0303L28.2803 24.5303C28.4267 24.3839 28.5 24.1919 28.5 24Z" fill="#222443" />
              </svg>
            </button>
          </div>
        </div>
      </section>
      <section className="home-blog">
        <div className="d-f jc-sb align-center">
          <h2 className="home-blog-title">From our blog</h2>
          <a href="" className="home-blog-all">See All Articles</a>
        </div>
        <div className="home-blog-box d-f">
          {
            BlogItemsList.filter((elem) => elem.id < 4).map((post)=> {
              return (
                <BlogItem
                  key={`resent-post${post.id}`}
                  {...post}
                />
              )
            })
          }
        </div>
      </section>
      <section className='home-cta'>
        <h2 className="home-cta-title">Ready to give your child a head start?</h2>
        <a href="" className="home-cta-link">Enroll Now</a>
      </section>
    </>
  )
}

export default Home