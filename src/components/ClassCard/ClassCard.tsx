import classes from './ClassCard.module.css'

type ClassCardProps = {
    id: number
    image: string
    title: string
    time: string
    quota: number
    age: string
    bgColor?: string
}

const ClassCard = ({ id, image, title, time, quota, age, bgColor = "rgba(255, 246, 241, 1)" }: ClassCardProps) => {
    return (
        <div className={classes.class_card} style={{ backgroundColor: bgColor }}>
            <div><img src={image} alt={`class${id}`} /></div>
            <div>
                <h4 className={classes.class_card_title}>{title}</h4>
                <div className={classes.class_card_info}>
                    <dl>
                        <dt>Time</dt>
                        <dd>{time}</dd>
                    </dl>
                    <dl>
                        <dt>Quota</dt>
                        <dd>{quota}</dd>
                    </dl>
                    <dl>
                        <dt>Age</dt>
                        <dd>{age}</dd>
                    </dl>
                </div>
            </div>
            <a href="" className={classes.class_card_book}>Book Class</a>
        </div>
    )
}

export default ClassCard