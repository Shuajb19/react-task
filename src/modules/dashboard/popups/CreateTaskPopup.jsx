import {Dialog} from "primereact/dialog";
import '../styles/create-task-popup.scss'
import ActionButton from "../components/ActionButton.jsx";
import React, {useState} from "react";
import {Controller, useForm} from 'react-hook-form';
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import {InputText} from "primereact/inputtext";
import {Dropdown} from "primereact/dropdown";
import {InputTextarea} from "primereact/inputtextarea";

function CreateTaskPopup(props) {
    const [visible, setVisible] = useState(false);
    const [isLoading, setIsloading] = useState(false)
    const open = () => setVisible(true);
    const close = () => {
        setVisible(false);
    }
    const triggerWithClick = React.cloneElement(props.trigger, {
        onClick: open,
    })
    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        formState: {errors},
    } = useForm({
        resolver: yupResolver(yup.object().shape({
            taskTitle: yup.string().required("Task title is required"),
            category: yup
                .string()
                .required('Category is required'),
            assignTo: yup
                .string()
                .required('Assign to is required'),
            note: yup.string().required("Note is required"),
        })),
        defaultValues: {
            category: "",
            assignTo: "",
            status: '',
            note: ''
        },
    });

    const categoryOptions = [
        {
            label: "Test",
            value: "test",
        },
        {
            label: "Test1",
            value: "test1",
        },
        {
            label: "Test2",
            value: "test2",
        },
        {
            label: "Test3",
            value: "test3",
        },
        {
            label: "Test4",
            value: "test4",
        }
    ]
    const assignOptions = [
        {
            label: "Shuajb",
            value: "shuajb"
        },
        {
            label: "Shuajb1",
            value: "shuajb1"
        },
        {
            label: "Shuajb2",
            value: "shuajb2"
        },
        {
            label: "Shuajb3",
            value: "shuajb3"
        },
        {
            label: "Shuajb4",
            value: "shuajb4"
        }
    ]
    const statusItems = [
        { id: 1, name: 'Cancelled', key: 'cancelled' },
        { id: 2, name: 'New', key: 'new' },
        { id: 3, name: 'In Progress', key: 'in-progress' },
        { id: 4, name: 'On Hold', key: 'on-hold' },
        { id: 5, name: 'Completed', key: 'completed' },
    ];
    const [isActive, setIsActive] = useState(false);

    const handleClick = (param, id) => {
        setValue('status', param)
        setIsActive(id);
    };

    const onSubmit = (params) => {
        setIsloading(true);
       setTimeout(() => {
           setIsloading(false);
           props.onTaskCreated(params)
           close()
       }, 800);
    }

    return (
        <>
            {triggerWithClick}
            <Dialog className="create-popup" header="Create Job" visible={visible} onHide={close} draggable={false}
                    modal>
                <div className="create-popup__header">
                    <div className="create-popup__header--info">
                        <span>
                            <i className="pi pi-info-circle"></i>
                        </span>
                        <p>
                            Here you’re creating a new task, please be careful while filling the information below, make
                            sure to select a status!
                        </p>
                    </div>
                    <div className="create-popup__header--statuses">
                        <ul className="status-list" role="list">
                            {statusItems.map((item) => (
                                <li
                                    key={item.id}
                                    onClick={() => handleClick(item.name, item.id)}
                                    className={isActive === item.id ? `status ${item.key} active` : `status ${item.key}`}
                                >
                                    <span>{item.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <form className="form">
                    <div className="form-group">
                        <label>Task title</label>
                        <InputText {...register('taskTitle')} className="text-input" type="input" placeholder="Enter name..."/>
                        <p className="form-field__error">{errors.taskTitle?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Category</label>
                        <Controller
                            name="category"
                            control={control}
                            render={({field}) => (
                                <Dropdown
                                    id="category"
                                    className="select-list"
                                    placeholder="Select task category"
                                    options={categoryOptions}
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                        <p className="form-field__error">{errors.category?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Assign To</label>
                        <Controller
                            name="assignTo"
                            control={control}
                            render={({field}) => (
                                <Dropdown
                                    id="assignTo"
                                    className="select-list"
                                    placeholder="Select user"
                                    options={assignOptions}
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                        <p className="form-field__error">{errors.assignTo?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Task title</label>
                        <InputTextarea {...register('note')} className="textarea-input" type="input" placeholder="Enter name..."/>
                        <p className="form-field__error">{errors.note?.message}</p>
                    </div>
                </form>

                <div className="create-popup__footer">
                    <ActionButton name="Close & Don't Save" icon="pi pi-times" color="red" onClick={close}/>
                    <ActionButton name={isLoading ? 'Saving...' : 'Save Changes'} icon="pi pi-check" color="green"
                                  disabled={isLoading} onClick={handleSubmit(onSubmit)} />
                </div>
            </Dialog>
        </>
    )
}

export default CreateTaskPopup;