import '../styles/status-badge.scss'

function StatusBadge(props) {
    return (
        <div className="status-badge" style={{backgroundColor: props.color}}>
            <p className="status-badge__text">{props.text}</p>
        </div>
    )
}

export default StatusBadge;