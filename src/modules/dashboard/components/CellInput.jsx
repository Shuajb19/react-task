import {InputText} from "primereact/inputtext";
import '../styles/cell-input.scss'

function CellInput(props) {
    return (
        <>
            <InputText className="cell-input" type="text" value={props.options.value} onChange={(e) => props.options.editorCallback(e.target.value)}
                       onKeyDown={(e) => e.stopPropagation()}/>
        </>
    )
}

export default CellInput;