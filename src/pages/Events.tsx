import { Link } from 'react-router-dom'
import './css/Events.css'

const Events = () => {
    return (
        <>
            <main className='events-main'>
                <div className="page-bredcrumbs d-f">
                    <Link to="/" className="prev-page">Home</Link>
                    <p>/</p>
                    <p className="current-page">Events</p>
                </div>
                <h1 className="classes-main-title">Upcoming Events</h1>
            </main>
            <div className="events-content d-f">
                <div className="events-item d-f">
                    <div className='events-item-info'>
                        <div className="events-item-date">
                            <h2 className="events-item-day">15</h2>
                            <h4 className="events-item-month">June</h4>
                        </div>
                        <h3 className="events-item-title">Summer Fun Day</h3>
                        <p className="events-item-location">Kindergarten Playground</p>
                        <a href="" className="events-item-more">See More Details</a>
                    </div>
                    <div><img src="/images/event1.png" alt="event1" /></div>
                </div>
                <div className="events-item d-f">
                    <div><img src="/images/event2.png" alt="event2" /></div>
                    <div className='events-item-info'>
                        <div className="events-item-date">
                            <h2 className="events-item-day">22</h2>
                            <h4 className="events-item-month">July</h4>
                        </div>
                        <h3 className="events-item-title">Kids Science Fairy</h3>
                        <p className="events-item-location">Kindergarten Hall</p>
                        <a href="" className="events-item-more">See More Details</a>
                    </div>

                </div>
                <div className="events-item d-f">
                    <div className='events-item-info'>
                        <div className="events-item-date">
                            <h2 className="events-item-day">18</h2>
                            <h4 className="events-item-month">Augt</h4>
                        </div>
                        <h3 className="events-item-title">Junior Art Show</h3>
                        <p className="events-item-location">Kindergarten Gallery</p>
                        <a href="" className="events-item-more">See More Details</a>
                    </div>
                    <div><img src="/images/event3.png" alt="event3" /></div>
                </div>
                <div className="events-item d-f">
                    <div><img src="/images/event4.png" alt="event4" /></div>
                    <div className='events-item-info'>
                        <div className="events-item-date">
                            <h2 className="events-item-day">09</h2>
                            <h4 className="events-item-month">Sept</h4>
                        </div>
                        <h3 className="events-item-title">Kid-Parents' Day</h3>
                        <p className="events-item-location">Kindergarten Auditorium</p>
                        <a href="" className="events-item-more">See More Details</a>
                    </div>
                </div>
            </div>
            <div className="events-brands">
                <img src="/images/brands-logos.png" alt="brands-logos" />
            </div>
        </>
    )
}

export default Events