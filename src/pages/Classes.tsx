import { Link } from 'react-router-dom'
import './css/Classes.css'
import ClassesList from '../db/ClassesList'
import { ClassCard } from '../components'

const Classes = () => {
    return (
        <>
            <main className='classes-main'>
                <div className="page-bredcrumbs d-f">
                    <Link to="/" className="prev-page">Home</Link>
                    <p>/</p>
                    <p className="current-page">Classes</p>
                </div>
                <h1 className="classes-main-title">Our Classes</h1>
            </main>
            <div className="classes-categories d-f">
                <button className='categories-btn categories-btn__active'>All Classes</button>
                <button className='categories-btn'>Toddler Class</button>
                <button className='categories-btn'>Early Learning</button>
                <button className='categories-btn'>Art & Craft</button>
                <button className='categories-btn'>Science & Nature</button>
                <button className='categories-btn'>Music</button>
                <button className='categories-btn'>Leadership</button>
            </div>
            <div className="classes-content d-f jc-sb">
                {
                    ClassesList.map((cl) => {
                        return (
                            <ClassCard
                                key={`classes${cl.id}`}
                                {...cl}
                            />
                        )
                    })
                }
            </div>
            <div className="classes-pages d-f jc-sb align-center">
                <button className='pages-btn'><img src="/images/arrow-left.png" alt="arrow-left" /></button>
                <div className="pages-nums d-f">
                    <h4 className="pages-num">1</h4>
                    <h4 className="pages-num pages-num__active">2</h4>
                    <h4 className="pages-num">3</h4>
                </div>
                <button className='pages-btn'><img src="/images/arrow-right.png" alt="arrow-right" /></button>
            </div>
            <div className="pos-r" style={{height: "722px", marginBottom: "64px"}}>
                <section className='classes-cta'>
                    <div className="classes-cta-content">
                        <h2 className="classes-cta-title">Get the best education</h2>
                        <p className="classes-cta-desc">
                            Join our kindergarten and watch your
                            children soar to the newest height.
                        </p>
                        <a href="" className="classes-cta-join">Join Now</a>
                    </div>
                    <div className="classes-cta-pic">
                        <img src="/images/classes-cta.png" alt="classes-cta" />
                    </div>
                </section>
                <div className="classes-brands">
                    <img src="/images/brands-logos.png" alt="brands-logos" />
                </div>
            </div>
        </>
    )
}

export default Classes