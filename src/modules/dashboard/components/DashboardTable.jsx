import {useEffect, useState} from "react";
import {Column} from "primereact/column";
import {DataTable} from "primereact/datatable";
import '../styles/dashboard-table.scss'
import StatusBadge from "./StatusBadge.jsx";
import CellInput from "./CellInput.jsx";

function DashboardTable({onEmit, filterKey, searchKey}) {
    const [tasks, setTasks] = useState([
        {
            id: 1,
            taskTitle: 'shuajb',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--new)" text="New"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 2,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--in-progress)" text="In Progress"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 3,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--on-hold)" text="On Hold"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 4,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--cancelled)" text="Cancelled"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 5,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--completed)" text="Completed"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 6,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--new)" text="New"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 7,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--new)" text="New"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 8,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--on-hold)" text="On Hold"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 9,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--in-progress)" text="In Progress"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 10,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--cancelled)" text="Cancelled"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 11,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--cancelled)" text="Cancelled"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 12,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--completed)" text="Completed"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 13,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--completed)" text="Completed"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 15,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: <StatusBadge color="var(--new)" text="New"/>,
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        }
    ]);
    const filteredTasks = () => {
        if (filterKey && searchKey.length === 0) {
            return filterKey ? tasks.filter((e) => e.status.props.text === filterKey) : tasks
        } else if (searchKey.length > 0) {
            return tasks.filter((task) => task.taskTitle.toLowerCase().includes(searchKey.toLowerCase()) || task.status.props.text.toLowerCase().includes(searchKey.toLowerCase()))
        }
        return tasks
    }

    useEffect(() => {
        onEmit(tasks);
    }, []);

    const columns = [
        {field: 'id', header: 'ID'},
        {field: 'taskTitle', header: 'Task Title'},
        {field: 'category', header: 'Category'},
        {field: 'assignedTo', header: 'Assigned To'},
        {field: 'status', header: 'Status'},
        {field: 'notes', header: 'Notes'},
        {header: 'Actions'}
    ];

    const textEditor = (options) => {
        return <CellInput options={options}/>
    };

    const onCellEditComplete = (e) => {
        let {rowData, newValue, field, originalEvent: event} = e;

        if (newValue.trim().length > 0) {
            rowData[field] = newValue;
        } else {
            event.preventDefault();
        }
    };

    const dynamicColumns = columns.map((col, i) => {
        return <Column key={col.field} columnKey={col.field} field={col.field} header={col.header}
                       editor={(options) => col.field === 'notes' ? textEditor(options) : options.value}
                       onCellEditComplete={col.field === 'notes' ? onCellEditComplete : ''}/>;
    });

    return (
        <div className="dashboard-table">
            <DataTable editMode="cell" value={filteredTasks()} reorderableColumns reorderableRows
                       onRowReorder={(e) => setTasks(e.value)}
                       tableStyle={{minWidth: '50rem'}}>
                <Column rowReorder style={{width: '3rem'}}/>
                {dynamicColumns}
            </DataTable>
        </div>
    )
}

export default DashboardTable;