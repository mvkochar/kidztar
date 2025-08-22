import { TeamMember } from '../components'
import TeamMembersList from '../db/TeamMembersList'
import './css/About.css'

const About = () => {
    return (
        <>
            <main className='about-main'>
                <div className="page-bredcrumbs d-f">
                    <a href="" className="prev-page">Home</a>
                    <p>/</p>
                    <p className="current-page">About</p>
                </div>
                <h1 className="about-main-title">About Kindergarten</h1>
            </main>
            <section className='about-content d-f align-center'>
                <div><img src="/images/about-pic.png" alt="about-pic" /></div>
                <div>
                    <h2 className="about-content-title">We provide a vibrant and nurturing class environment.</h2>
                    <p className="about-content-desc">
                        Our experienced educators are dedicated to fostering curiosity and development.
                        Through personalized attention and innovative methods, we empower children
                        to thrive academically & socially.
                    </p>
                </div>
            </section>
            <section className='about-values'>
                <div className="d-f jc-sb">
                    <h2 className="about-values-title">What we believe in Kidztar</h2>
                    <p className="about-values-desc">
                        Discover how our kindergarten fosters a love
                        for learning through innovative early education.
                    </p>
                </div>
                <div className="about-values-box d-f">
                    <div className="about-values-item d-f">
                        <div><img src="/images/about-values1.png" alt="about-values1" /></div>
                        <dl>
                            <dt>Community</dt>
                            <dd>Building supportive and inclusive community.</dd>
                        </dl>
                    </div>
                    <div className="about-values-item d-f">
                        <div><img src="/images/about-values2.png" alt="about-values2" /></div>
                        <dl>
                            <dt>Respect</dt>
                            <dd>Teaching respect for oneself and other children.</dd>
                        </dl>
                    </div>
                    <div className="about-values-item d-f">
                        <div><img src="/images/about-values3.png" alt="about-values3" /></div>
                        <dl>
                            <dt>Creativity</dt>
                            <dd>Encouraging creative expression and innovation.</dd>
                        </dl>
                    </div>
                    <div className="about-values-item d-f">
                        <div><img src="/images/about-values4.png" alt="about-values4" /></div>
                        <dl>
                            <dt>Growth</dt>
                            <dd>Promoting personal growth and knowledge learning.</dd>
                        </dl>
                    </div>
                </div>

            </section>
            <section className='about-classes'>
                <h2 className="about-classes-title">Discover our professional classes</h2>
                <div className="about-classes-box d-f">
                    <div className="about-classes-item d-f">
                        <div><img src="/images/about-classes/1.png" alt="about-classes1" /></div>
                        <dl>
                            <dt>Toddler Class</dt>
                            <dd>Fun activities to nurture early development and social skills.</dd>
                        </dl>
                    </div>
                    <div className="about-classes-item d-f">
                        <div><img src="/images/about-classes/2.png" alt="about-classes2" /></div>
                        <dl>
                            <dt>Art Class</dt>
                            <dd>Creative projects that inspire imagination and motoric skills.</dd>
                        </dl>
                    </div>
                    <div className="about-classes-item d-f">
                        <div><img src="/images/about-classes/3.png" alt="about-classes3" /></div>
                        <dl>
                            <dt>Math Class</dt>
                            <dd>Hands-on fun activities to introduce basic math concept.</dd>
                        </dl>
                    </div>
                    <div className="about-classes-item d-f">
                        <div><img src="/images/about-classes/4.png" alt="about-classes4" /></div>
                        <dl>
                            <dt>Nature Class</dt>
                            <dd>Outdoor explorations to spark curiosity and appreciation.</dd>
                        </dl>
                    </div>
                    <div className="about-classes-item d-f">
                        <div><img src="/images/about-classes/5.png" alt="about-classes5" /></div>
                        <dl>
                            <dt>Music Class</dt>
                            <dd>Engaging musical experience to develop rhythm and melody.</dd>
                        </dl>
                    </div>
                    <div className="about-classes-item d-f">
                        <div><img src="/images/about-classes/6.png" alt="about-classes6" /></div>
                        <dl>
                            <dt>Reading Class</dt>
                            <dd>Storytime and literacy activities to foster love for book reading.</dd>
                        </dl>
                    </div>
                </div>
                <a href="" className="about-classes-link">Enroll A Class</a>
            </section>
            <section className='about-awards d-f align-center'>
                <div>
                    <h2 className="about-awards-title">Explore and grow with Kidztar</h2>
                    <p className="about-awards-desc">
                        We provide a vibrant and nurturing environment for young learners
                        to explore and grow through personalized attention and innovative methods.
                    </p>
                    <div className="about-awards-logos d-f">
                        <div><img src="/images/award1.png" alt="award1" /></div>
                        <div><img src="/images/award2.png" alt="award2" /></div>
                        <div><img src="/images/award3.png" alt="award3" /></div>
                    </div>
                </div>
                <div><img src="/images/about-awards.png" alt="about-awards" /></div>
            </section>
            <section className='about-team'>
                <div className="d-f jc-sb">
                    <h2 className='about-team-title'>Meet our teachers</h2>
                    <a href="" className='about-team-all'>See All Teachers</a>
                </div>
                <div className="about-team-box d-f">
                    {
                        TeamMembersList.filter((elem) => elem.id > 3 && elem.id < 7).map((member) => {
                            return (
                                <TeamMember
                                    key={`featuredMember${member.id}`}
                                    {...member}
                                />
                            )
                        })
                    }
                </div>
            </section>
            <div className="about-video">
                <img src="/images/about-video.png" alt="about-video" />
            </div>
            <div className="about-stats d-f">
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
            <section className='about-cta'>
                <h2 className="about-cta-title">Ready to give your child a head start?</h2>
                <a href="" className="about-cta-link">Enroll Now</a>
            </section>
        </>
    )
}

export default About