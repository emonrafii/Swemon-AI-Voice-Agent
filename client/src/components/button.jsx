export function Btn({text, svg, onClick, type="button", id="Btn"}){
    return(
        <button id={id} type={type} onClick={onClick}>{svg}{text}</button>
    )
}