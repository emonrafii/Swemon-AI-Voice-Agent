import { useState } from 'react';
import Logo from '../logo.svg'
import {Link, useNavigate} from 'react-router-dom'
import { InputGroup } from '../components/inputGroup';

function Login(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:3001/auth/login", {
                method: "POST",
                credentials: "include",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({email, password})
            });
            const data = await res.json();
            if (data.success) {
                navigate("/dashboard", { replace: true });
                window.location.reload();
            }else {
                alert(data.message);
            }
        }catch (err) {console.log(err); alert("Server Error");}
    };
    return(
        <>
            <section style={{background: 'white', display: 'flex', alignItems: 'center'}}>
                <div className="innerContainer">
                    <div class="logoPart"><img className='bigLogo' src={Logo} alt="" /></div>
                    <div class="content">
                        <h1>Log in Here</h1>
                        <p>Enter your email and password below to log in</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <InputGroup type="email" id="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)}
                        icon={<svg viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M2.5 0.5C1.25736 0.5 0.25 1.50736 0.25 2.75V13.25C0.25 14.4926 1.25736 15.5 2.5 15.5H17.5C18.7426 15.5 19.75 14.4926 19.75 13.25V2.75C19.75 1.50736 18.7426 0.5 17.5 0.5H2.5ZM18.25 2H1.75V14H18.25V2Z" fill="#360802"></path><path d="M4.75 5L9.6279 7.78737C9.85847 7.91913 10.1415 7.91913 10.3721 7.78737L15.25 5" stroke="#360802" strokeWidth="1.5" strokeLinecap="square"></path></svg>}
                        />
                        <InputGroup type="password" id="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                        icon={<svg viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M5.25 9.14746C4.00736 9.14746 3 10.1548 3 11.3975V20.3975C3 21.6401 4.00736 22.6475 5.25 22.6475H18.75C19.9926 22.6475 21 21.6401 21 20.3975V11.3975C21 10.1548 19.9926 9.14746 18.75 9.14746H5.25ZM19.5 10.6475H4.5V21.1475H19.5V10.6475Z" fill="#360802"></path><path fillRule="evenodd" clipRule="evenodd" d="M9 3.14746C7.75736 3.14746 6.75 4.15482 6.75 5.39746V10.6475H17.25V5.39746C17.25 4.15482 16.2426 3.14746 15 3.14746H9ZM15.75 4.64746H8.25V9.14746H15.75V4.64746Z" fill="#360802"></path><path fillRule="evenodd" clipRule="evenodd" d="M12 12.8975C10.7574 12.8975 9.75 13.9048 9.75 15.1475V16.6475C9.75 17.8901 10.7574 18.8975 12 18.8975C13.2426 18.8975 14.25 17.8901 14.25 16.6475V15.1475C14.25 13.9048 13.2426 12.8975 12 12.8975ZM12.75 17.3975V14.3975H11.25V17.3975H12.75Z" fill="#360802"></path></svg>}
                        />
                        <button type="submit" class="submitButton">Login</button>
                    </form>
                    <div class="bottomFooter">
                        <ul>
                            <li><Link to="">Privacy Policy</Link></li> 
                            <li><Link to="">Support</Link></li> 
                        </ul>
                        <p id="smallP">@ 2026 Swemon</p>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Login