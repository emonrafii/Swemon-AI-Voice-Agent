import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export function LogOut({ userName = "Admin", userInitial = "A" }) {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const navigate = useNavigate();
    const navRef = useRef(null);
    const handleLogout = async () => {
        try {
            const res = await fetch("http://localhost:3001/auth/logout",
                {
                    method: "POST",
                    credentials: "include"
                }
            );
            const data = await res.json();
            if(data.success){
                setIsNavOpen(false);
                navigate("/", { replace: true });
                window.location.reload();
            }
        } catch(err){console.log("Logout Error:", err);}
    };
    useEffect(() => {
        function handleClickOutside(event) {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setIsNavOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    return(
        <>
            <nav ref={navRef}>
                <div className="navWrapper">
                    <button className="navBtn" onClick={() => setIsNavOpen(!isNavOpen)}> <div className="img">{userInitial}</div> <span>{userName}</span> <svg className={`chevronIcon ${isNavOpen ? 'rotate' : ''}`} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M12.0001 13.9394L6.53039 8.46973L5.46973 9.53039L10.4091 14.4697C11.2877 15.3484 12.7124 15.3484 13.591 14.4697L18.5304 9.53039L17.4697 8.46973L12.0001 13.9394Z" fill="#360802"></path></svg></button>
                    {isNavOpen && (
                        <div className="navDropdown">
                            <Link to="/dashboard/settings" className="menu-item"><svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_46_22722)"><path d="M14.25 12.8972C14.25 14.1399 13.2426 15.1472 12 15.1472C10.7574 15.1472 9.75 14.1399 9.75 12.8972C9.75 11.6546 10.7574 10.6472 12 10.6472C13.2426 10.6472 14.25 11.6546 14.25 12.8972Z" stroke="#360802" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path><path fillRule="evenodd" clipRule="evenodd" d="M14.9849 5.69096L13.91 3.96462C13.0294 2.55036 10.9706 2.55036 10.09 3.96463L9.01507 5.69096L7.03427 5.23035C5.41154 4.85301 3.95579 6.30876 4.33314 7.93149L4.79374 9.91229L3.06741 10.9872C1.65314 11.8679 1.65314 13.9266 3.06741 14.8072L4.79374 15.8821L4.33314 17.8629C3.95579 19.4857 5.41154 20.9414 7.03427 20.5641L9.01507 20.1035L10.09 21.8298C10.9706 23.2441 13.0294 23.2441 13.91 21.8298L14.9849 20.1035L16.9657 20.5641C18.5885 20.9414 20.0442 19.4857 19.6669 17.8629L19.2063 15.8821L20.9326 14.8072C22.3469 13.9266 22.3469 11.8679 20.9326 10.9872L19.2063 9.91229L19.6669 7.93149C20.0442 6.30875 18.5885 4.85301 16.9657 5.23035L14.9849 5.69096ZM18.192 6.70523L14.1782 7.63857L12 4.14042L9.8218 7.63857L5.80801 6.70523L6.74136 10.719L3.24321 12.8972L6.74136 15.0754L5.80801 19.0892L9.8218 18.1559L12 21.654L14.1782 18.1559L18.192 19.0892L17.2586 15.0754L20.7568 12.8972L17.2586 10.719L18.192 6.70523Z" fill="#360802"></path></g><defs><clipPath id="clip0_46_22722"><rect width="24" height="24" fill="white" transform="translate(0 0.897217)"></rect></clipPath></defs></svg> Manage account </Link>
                            <button onClick={handleLogout} style={{border: 'none'}} className="menu-item logoutBtn"><svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M12 3.72119H8C6.89543 3.72119 6 4.61662 6 5.72119V18.4836C6 19.5882 6.89543 20.4836 8 20.4836H12V18.8957H7.62305V5.30957H12V3.72119Z" fill="#360802"></path><path d="M11 12.186L20.1526 12.186" stroke="#360802" strokeWidth="1.5"></path><path fillRule="evenodd" clipRule="evenodd" d="M19.3352 12.1861L15.6229 8.47375L16.6836 7.41309L19.8656 10.5951C20.7443 11.4737 20.7443 12.8984 19.8656 13.777L16.6836 16.959L15.6229 15.8984L19.3352 12.1861Z" fill="#360802"></path></svg> Logout </button>                                        
                        </div>
                    )}
                </div>
            </nav>
        </>
    )
}