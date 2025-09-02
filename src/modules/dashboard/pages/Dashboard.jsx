import StatusCard from "../components/StatusCard.jsx";
import '../styles/dashboard.scss'
import ActionButton from "../components/ActionButton.jsx";
import SearchInput from "../components/SearchInput.jsx";
import DashboardTable from "../components/DashboardTable.jsx";
import {useState} from "react";
import CreateTaskPopup from "../popups/CreateTaskPopup.jsx";

function Dashboard() {
    const [tasks, setTasks] = useState(null);
    const [newTask, setNewTask] = useState(null);
    const [inProgress, setInProgress] = useState(null);
    const [onHold, setOnHold] = useState(null);
    const [cancelled, setCancelled] = useState(null);
    const [completed, setCompleted] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleEmit = (data) => {
        setNewTask(data?.filter((e) => e.status.props.text === 'New')?.length || 0);
        setInProgress(data?.filter((e) => e.status.props.text === 'In Progress')?.length || 0);
        setOnHold(data?.filter((e) => e.status.props.text === 'On Hold')?.length || 0);
        setCancelled(data?.filter((e) => e.status.props.text === 'Cancelled')?.length || 0);
        setCompleted(data?.filter((e) => e.status.props.text === 'Completed')?.length || 0);
    };

    const handleCardEmit = (data) => {
        setTasks(data)
    }

    const handleTaskCreated = (data) => {
        // setTasks(data)
        console.log(data)
        // console.log(tasks)
    }

    return (
        <section>
            <header className="header">
                <p className="header-title">
                    Title of the page
                </p>
                <span className="header-icon">
                    <i className="pi pi-times"></i>
                </span>
            </header>
            <main className="content">
                <div className="content-header">
                    <StatusCard color="new" value={newTask} title="New" onEmit={handleCardEmit}/>
                    <StatusCard color="inProgress" value={inProgress} title="In Progress" onEmit={handleCardEmit}/>
                    <StatusCard color="onHold" value={onHold} title="On Hold" onEmit={handleCardEmit}/>
                    <StatusCard color="cancelled" value={cancelled} title="Cancelled" onEmit={handleCardEmit}/>
                    <StatusCard color="completed" value={completed} title="Completed" onEmit={handleCardEmit}/>
                </div>
                <div className="content-main">
                    <div className="content-main__header">
                        <SearchInput placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        <CreateTaskPopup
                            trigger={<ActionButton name="Create New" icon="pi pi-plus" color="green"/>}
                            data={{tasks}}
                            onTaskCreated={handleTaskCreated}
                        />
                    </div>
                    <div className="content-main__body">
                        <DashboardTable onEmit={handleEmit} filterKey={tasks} searchKey={searchTerm}  />
                    </div>
                </div>
            </main>
            <footer className="footer">
                <ActionButton color="red" name="Close" icon="pi pi-times"/>
            </footer>
        </section>
    )
}

export default Dashboard;