import StatusCard from "../components/StatusCard.jsx";
import '../styles/dashboard.scss'
import ActionButton from "../components/ActionButton.jsx";
import SearchInput from "../components/SearchInput.jsx";
import DashboardTable from "../components/DashboardTable.jsx";

function Dashboard() {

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
                    <StatusCard color="#EE8A35" value="5" title="New"/>
                    <StatusCard color="#F6CB52" value="2" title="In Progress"/>
                    <StatusCard color="#E9C466" value="6" title="On Hold"/>
                    <StatusCard color="#E75651" value="0" title="Cancelled"/>
                    <StatusCard color="#7AC14D" value="12" title="Completed"/>
                </div>
                <div className="content-main">
                    <div className="content-main__header">
                        <SearchInput placeholder="Search..." />
                        <ActionButton name="Create New" color="green" icon="pi pi-plus" />
                    </div>
                    <div className="content-main__body">
                        <DashboardTable />
                    </div>
                </div>
            </main>
            <footer className="footer">
                <ActionButton color="red" name="Close" icon="pi pi-times" />
            </footer>
        </section>
    )
}

export default Dashboard;