import { Link } from 'react-router-dom'
import './css/Teachers.css'
import TeamMembersList from '../db/TeamMembersList'
import { TeamMember } from '../components'

const Teachers = () => {
    return (
        <>
            <main className='teachers-main'>
                <div className="page-bredcrumbs d-f">
                    <Link to="/" className="prev-page">Home</Link>
                    <p>/</p>
                    <p className="current-page">Teachers</p>
                </div>
                <h1 className="classes-main-title">Our Teachers</h1>
            </main>
            <div className="teachers-content d-f jc-sb">
                {
                    TeamMembersList.map((member) => {
                        return (
                            <TeamMember
                                key={`teacher${member.id}`}
                                {...member}
                            />
                        )
                    })
                }
            </div>
            <section className='teachers-cta'>
                <h2 className="teachers-cta-title">Ready to give your child a head start?</h2>
                <a href="" className="teachers-cta-link">Enroll Now</a>
            </section>
        </>
    )
}

export default Teachers