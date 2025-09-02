import {useState} from "react";
import {Column} from "primereact/column";
import {DataTable} from "primereact/datatable";
import '../styles/dashboard-table.scss'

function DashboardTable() {
    const [products, setProducts] = useState([
        {
            id: 1,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: 'Lorem Ipsum',
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 2,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: 'Lorem Ipsum',
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 3,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: 'Lorem Ipsum',
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 4,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: 'Lorem Ipsum',
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        },
        {
            id: 5,
            taskTitle: 'Lorem Ipsum',
            category: 'Lorem Ipsum',
            assignedTo: 'Lorem Ipsum',
            status: 'Lorem Ipsum',
            notes: 'Lorem Ipsum Lorem Ipsum Lorem Ipsum',
        }
    ]);
    const columns = [
        { field: 'id', header: 'ID' },
        { field: 'taskTitle', header: 'Task Title' },
        { field: 'category', header: 'Category' },
        { field: 'assignedTo', header: 'Assigned To' },
        { field: 'status', header: 'Status' },
        { field: 'notes', header: 'Notes' },
        { header: 'Actions' }
    ];

    const dynamicColumns = columns.map((col, i) => {
        return <Column key={col.field} columnKey={col.field} field={col.field} header={col.header} />;
    });

    return (
        <div className="dashboard-table">
            <DataTable value={products} reorderableColumns reorderableRows onRowReorder={(e) => setProducts(e.value)} tableStyle={{ minWidth: '50rem' }}>
                <Column rowReorder style={{ width: '3rem' }} />
                {dynamicColumns}
            </DataTable>
        </div>
    )
}

export default DashboardTable;