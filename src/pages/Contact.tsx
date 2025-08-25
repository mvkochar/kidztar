import { FaqItem } from '../components'
import FaqItemsList from '../db/FaqItemsList'
import './css/Contact.css'

const Contact = () => {
    return (
        <>
            <main className='contact-main d-f'>
                <div>
                    <h1 className="contact-main-title">Get in Touch with Our School</h1>
                    <p className="contact-main-desc">
                        We are here to answer any questions
                        and provide information about our programs.
                    </p>
                    <div className="contact-main-hours">
                        <h5 className="hours-title">Class Hours</h5>
                        <div className="hours-time d-f">
                            <dl>
                                <dt>Mon - Thu</dt>
                                <dd>07:00 AM - 04:00 PM</dd>
                            </dl>
                            <dl>
                                <dt>Fri</dt>
                                <dd>07:00 AM - 03:00 PM</dd>
                            </dl>
                            <dl>
                                <dt>Sat - Sun</dt>
                                <dd>Holiday</dd>
                            </dl>
                        </div>
                    </div>
                </div>
                <form action="" className='contact-main-fm'>
                    <div className="input-box d-f">
                        <input type="text" name='contactName' placeholder='Your Name' />
                        <input type="email" name="contactEmail" placeholder='Email Address' />
                        <textarea name="contactMsg" placeholder='Your Message'></textarea>
                    </div>
                    <button type="button">Send Message</button>
                </form>
            </main>
            <div className="contact-about">
                <div className='contact-map'>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d193595.4281238187!2d-74.1443128064983!3d40.697570902639306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sNew%20Yourk%20Kindergarten%20Lane%2C%20Eduville%2C%20State%2C%2012345!5e0!3m2!1suk!2sua!4v1756115174208!5m2!1suk!2sua" width="1240" height="522" style={{ border: 0 }} loading="lazy"></iframe>
                    <a href="" className="contact-map-view">View in Maps</a>
                </div>
                <div className="contact-touch d-f">
                    <div>
                        <h2 className="contact-touch-title">Visit Us</h2>
                        <p className="contact-touch-location">123 Kindergarten Lane, Eduville, State, 12345</p>
                    </div>
                    <div>
                        <dl>
                            <dt>Phone</dt>
                            <dd>Email</dd>
                        </dl>
                        <dl>
                            <dt>Email</dt>
                            <dd>admission@kidztar.edu</dd>
                        </dl>
                    </div>
                    <div><img src="/images/shrub.png" alt="shrub" /></div>
                </div>

            </div>
            <section className='contact-faq d-f'>
                <div className="contact-faq-content d-f">
                    {
                        FaqItemsList.map((faq) => {
                            return (
                                <FaqItem
                                    key={`contact-faq${faq.id}`}
                                    {...faq}
                                />
                            )
                        })
                    }
                </div>
                <div>
                    <h2 className="contact-faq-title">Answers for Questions</h2>
                    <p className="contact-faq-desc">
                        Everything you need to know about our
                        programs and services.
                    </p>
                    <div className="contact-faq-pic">
                        <img src="/images/contact-faq.png" alt="contact-faq" />
                    </div>
                </div>
            </section>
            <section className='contact-cta'>
                <h2 className="contact-cta-title">Ready to give your child a head start?</h2>
                <a href="" className="contact-cta-link">Enroll Now</a>
            </section>
        </>
    )
}

export default Contact