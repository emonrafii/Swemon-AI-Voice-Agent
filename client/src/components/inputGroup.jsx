import React from 'react';

export function InputGroup({type, id, label, icon, value, onChange}) {
    return (
        <div className={`${type} input`}>
            {icon}
            <div className="inputField">
                <input type={type} id={id} placeholder=" " value={value} onChange={onChange}/>
                <label htmlFor={id}>{label}</label>
            </div>
        </div>
    );
}