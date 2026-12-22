import { useState } from 'react';
import logo from '../logo.svg';
import icon from '../icon.svg'
import { NavLink } from 'react-router-dom';

export function SideBar(){
        const [collapsed, setCollapsed] = useState(() => {
        const savedState = localStorage.getItem('sidebar_collapsed');
        return savedState ? JSON.parse(savedState) : false;
    });
    const toggleSidebar = () => {
        setCollapsed((prev) => {
            const newState = !prev;
            localStorage.setItem('sidebar_collapsed', JSON.stringify(newState));
            return newState;
        });
    };
    return(
        <div className={`sideBar ${collapsed ? "collapsed" : ""}`}>
            <div className="logo bar">
              <div>
              {collapsed ? (
                <img src={icon} alt="Icon" className="smallLogo" />
              ) : (
                <img src={logo} alt="Logo" className="bigLogo" />
              )}
              </div>
              <svg onClick={toggleSidebar} style={{width: '2.25rem', cursor: 'pointer'}} xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M4 8H20M4 16H20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <ul className='sideLinks bar'>
              <li><NavLink end to='/dashboard'> <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.75 10.5L12 4L20.25 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 9.75V20H18V9.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 20V14H14V20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg> <span>Overview</span> </NavLink></li>
              <li><NavLink to='/dashboard/account'> <svg viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 17.3975C4.5 16.1548 5.50736 15.1475 6.75 15.1475H17.25C18.4926 15.1475 19.5 16.1548 19.5 17.3975V21.1475H18V16.6475H6L6 21.1475H4.5L4.5 17.3975Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 13.6475C14.4853 13.6475 16.5 11.6327 16.5 9.14746C16.5 6.66218 14.4853 4.64746 12 4.64746C9.51472 4.64746 7.5 6.66218 7.5 9.14746C7.5 11.6327 9.51472 13.6475 12 13.6475ZM12 12.1475C13.6569 12.1475 15 10.8043 15 9.14746C15 7.49061 13.6569 6.14746 12 6.14746C10.3431 6.14746 9 7.49061 9 9.14746C9 10.8043 10.3431 12.1475 12 12.1475Z" fill="currentColor"/></svg> <span>Accounts</span> </NavLink></li>
              <li><NavLink to='/dashboard/calllogs'> <svg viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_2662_8949)"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.25 15.6475H18.9395L15.4456 20.0146L16.6169 20.9516L20.1107 16.5845C20.8965 15.6024 20.1973 14.1475 18.9395 14.1475L4.25 14.1475V15.6475Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M19.75 10.1475H5.06047L8.55418 5.78033L7.38288 4.84329L3.88917 9.21042C3.10345 10.1926 3.80271 11.6475 5.06047 11.6475L19.75 11.6475V10.1475Z" fill="currentColor"></path></g><defs><clipPath id="clip0_2662_8949"><rect width="24" height="24" fill="white" transform="translate(0 0.897461)"></rect></clipPath></defs></svg> <span>Call Logs</span> </NavLink></li>
              <li><NavLink to='/dashboard/knowledge'><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V20" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/><path d="M20 12L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg> <span>Knowledge</span> </NavLink></li>
              <li><NavLink to='/dashboard/settings'> 
              <svg viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_46_22722)"><path d="M14.25 12.8972C14.25 14.1399 13.2426 15.1472 12 15.1472C10.7574 15.1472 9.75 14.1399 9.75 12.8972C9.75 11.6546 10.7574 10.6472 12 10.6472C13.2426 10.6472 14.25 11.6546 14.25 12.8972Z" stroke="#360802" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M14.9849 5.69096L13.91 3.96462C13.0294 2.55036 10.9706 2.55036 10.09 3.96463L9.01507 5.69096L7.03427 5.23035C5.41154 4.85301 3.95579 6.30876 4.33314 7.93149L4.79374 9.91229L3.06741 10.9872C1.65314 11.8679 1.65314 13.9266 3.06741 14.8072L4.79374 15.8821L4.33314 17.8629C3.95579 19.4857 5.41154 20.9414 7.03427 20.5641L9.01507 20.1035L10.09 21.8298C10.9706 23.2441 13.0294 23.2441 13.91 21.8298L14.9849 20.1035L16.9657 20.5641C18.5885 20.9414 20.0442 19.4857 19.6669 17.8629L19.2063 15.8821L20.9326 14.8072C22.3469 13.9266 22.3469 11.8679 20.9326 10.9872L19.2063 9.91229L19.6669 7.93149C20.0442 6.30875 18.5885 4.85301 16.9657 5.23035L14.9849 5.69096ZM18.192 6.70523L14.1782 7.63857L12 4.14042L9.8218 7.63857L5.80801 6.70523L6.74136 10.719L3.24321 12.8972L6.74136 15.0754L5.80801 19.0892L9.8218 18.1559L12 21.654L14.1782 18.1559L18.192 19.0892L17.2586 15.0754L20.7568 12.8972L17.2586 10.719L18.192 6.70523Z" fill="#360802"></path></g><defs><clipPath id="clip0_46_22722"><rect width="24" height="24" fill="white" transform="translate(0 0.897217)"></rect></clipPath></defs></svg> <span>Settings</span> </NavLink></li>
            </ul>
        </div>
    )
}