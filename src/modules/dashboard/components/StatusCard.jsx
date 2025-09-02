import '../styles/status-card.scss'

function StatusCard(props) {
    return (
        <div className="status-card" style={{backgroundColor: props.color}}>
            <div className="status-card__main">
                <p className="value">{props.value}</p>
                <p className="title">{props.title}</p>
            </div>
        </div>
    )
}

export default StatusCard;