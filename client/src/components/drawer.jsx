import React from 'react';

export function Drawer({ isOpen, onClose, title, children }) {
    return (
        <>
            <div className={`overlay ${isOpen ? "show" : ""}`} onClick={onClose}></div>
            <div className={`accountDrawer ${isOpen ? "open" : ""}`}>
                <div className="header">
                    <h2>{title}</h2>
                    <button className="closeBtn" onClick={onClose}><svg viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.47119 1.23535L1.23548 9.47107" stroke="currentColor" strokeWidth="0.970588"></path><path d="M9.47119 9.47119L1.23548 1.23548" stroke="currentColor" strokeWidth="0.970588"></path></svg></button>
                </div>
                <div className="drawerBody">{children} </div>
            </div>
        </>
    );
}