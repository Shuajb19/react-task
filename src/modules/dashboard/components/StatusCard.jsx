import '../styles/status-card.scss'
import {useState} from "react";

const colorMap = {
    new: {
        background: 'var(--new)',
        hover: '0px 0px 3px 1px var(--new)'
    },
    inProgress: {
        background: 'var(--in-progress)',
        hover: '0px 0px 3px 1px var(--in-progress)'
    },
    onHold: {
        background: 'var(--on-hold)',
        hover: '0px 0px 3px 1px var(--on-hold)'
    },
    cancelled: {
        background: 'var(--cancelled)',
        hover: '0px 0px 3px 1px var(--cancelled)'
    },
    completed: {
        background: 'var(--completed)',
        hover: '0px 0px 3px 1px var(--completed)'
    }
};

function StatusCard({color, value, title, onEmit}) {
    const {background, hover} = colorMap[color] || colorMap.completed;
    const [ishovered, setHovered] = useState(false);

    return (
        <div className="status-card" style={{backgroundColor: background, boxShadow: ishovered ? hover : null}}
             onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => onEmit(title)}>
            <div className="status-card__main">
                <p className="value">{value}</p>
                <p className="title">{title}</p>
            </div>
        </div>
    )
}

export default StatusCard;