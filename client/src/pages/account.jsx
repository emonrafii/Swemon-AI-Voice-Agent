import { useState, useEffect } from "react";
import { SideBar } from '../components/sideBar';
import { Drawer } from '../components/drawer';
import { LogOut } from '../components/logOut';

function Account() {
    const [accounts, setAccounts] = useState([]);
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [openSidebar, setOpenSidebar] = useState(false);
    useEffect(() => {
        fetch("http://localhost:3001/dashboard/accounts",{
            credentials:"include"
        })
        .then(res=>res.json())
        .then(data=>setAccounts(data))
    },[]);
    return(
        <>
            <section>
                <div className="container">
                    <SideBar/>
                    <div className="mainBody">
                        <LogOut userName="Admin" userInitial="A" />
                        <div className="accounts">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Account ID</th>
                                        <th>Account name</th>
                                        <th>Account Number</th>
                                        <th>Type</th>
                                        <th>Amount</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {accounts.map((account) => (
                                        <tr key={account._id} onClick={() => { setSelectedAccount(account); setOpenSidebar(true); }}>
                                            <td style={{display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: '600'}}> <svg viewBox="0 0 64 64" width="24" height="24"><circle cx="32" cy="32" r="30" fill="#006A4E"/><circle cx="32" cy="32" r="10" fill="#F42A41"/></svg>{account.accountId}</td>
                                            <td>{account.name}</td>
                                            <td style={{fontWeight: '600'}}>{account.accountNo}</td>
                                            <td>{account.type}</td>
                                            <td style={{fontWeight: 600}}>৳ {account.balance}</td>
                                            <td style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                                                <button><svg style={{width: '2rem'}} viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_3006_12146)"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.75 2.39648V7.64648L21 7.64648V9.14648H14.25L14.25 2.39648L15.75 2.39648Z" fill="#360802" fill-opacity="0.5"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M3 4.64648C3 3.40384 4.00736 2.39648 5.25 2.39648L15.75 2.39648L21 7.64648L21 21.1465C21 22.3891 19.9926 23.3965 18.75 23.3965H15.75V21.8965H19.5L19.5 8.02148L15.375 3.89648L4.5 3.89648L4.5 10.6465H3L3 4.64648Z" fill="#360802" fill-opacity="0.5"></path><circle cx="9.00002" cy="17.3965" r="5.25002" stroke="#360802" stroke-opacity="0.5" stroke-width="1.5"></circle><path d="M4.84991 20.8039L2.15062 23.1942" stroke="#360802" stroke-opacity="0.5" stroke-width="1.5"></path></g><defs><clipPath id="clip0_3006_12146"><rect width="24" height="24" fill="white" transform="translate(0 0.896484)"></rect></clipPath></defs></svg></button>
                                                <button><svg style={{width: '2.5rem'}} viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_3006_11544)"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.75 6.14648H20.25V7.64648H3.75V6.14648Z" fill="#F73B20"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M9 3.14648H15V4.64648H9V3.14648Z" fill="#F73B20"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M18 6.14648H6V20.3965C6 21.6391 7.00736 22.6465 8.25 22.6465H15.75C16.9926 22.6465 18 21.6391 18 20.3965V6.14648ZM16.5 7.64648H7.5V21.1465H16.5V7.64648Z" fill="#F73B20"></path></g><defs><clipPath id="clip0_3006_11544"><rect width="24" height="24" fill="white" transform="translate(0 0.896484)"></rect></clipPath></defs></svg></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <Drawer isOpen={openSidebar} onClose={() => setOpenSidebar(false)} title="Account Details">
                        {selectedAccount && (
                            <>
                                <div className="info">
                                    <div className="content" style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
                                        <svg style={{ width: '3.5rem'}} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="30" fill="#006A4E"/><circle cx="32" cy="32" r="10" fill="#F42A41"/></svg>
                                        <h4>{selectedAccount.type}</h4>
                                    </div>
                                    <h2 style={{marginBottom: '0'}}>৳ {selectedAccount.balance}</h2>
                                </div>
                                <div className="info">
                                    <h4>Account details</h4>
                                    <div className="transactionBox">
                                        <div className="text">
                                            <p id='smallP'>Account Name</p>
                                            <p>{selectedAccount.name}</p>
                                        </div>
                                        <div className="text">
                                            <p id='smallP'>Phone NO</p>
                                            <p>{selectedAccount.number}</p>
                                        </div>
                                        <div className="text">
                                            <p id='smallP'>Email</p>
                                            <p>{selectedAccount.email}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="info">
                                    <h4>Transaction details</h4>
                                    <div className="transactionBox">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Type</th>
                                                    <th>From</th>
                                                    <th>Amount</th>
                                                    <th>Time</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {selectedAccount.transactions && selectedAccount.transactions.length > 0 ? (
                                                    selectedAccount.transactions.map((transaction) => (
                                                        <tr key={transaction._id}>
                                                            <td>{transaction.type}</td>
                                                            <td style={{fontWeight: '600'}}>{transaction.from || "N/A"}</td>
                                                            <td>৳ {transaction.amount}</td>
                                                            <td>{new Date(transaction.createdAt).toLocaleString()}</td>
                                                            <td style={{fontWeight: '600'}}> <span className={`status ${transaction.status?.toLowerCase()}`}>{transaction.status} </span> </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="5" style={{textAlign: "center"}}>No transactions found</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="info">
                                    <h4>Digital Banking Info</h4>
                                        <div className="cardInfo">
                                            <table>
                                                <thead>
                                                    <tr>
                                                        <th>Account ID</th>
                                                        <th>Card No</th>
                                                        <th>Holder Name</th>
                                                        <th>Pin</th>
                                                        <th>Expire Date</th>
                                                        <th>security Question</th>
                                                        <th>security Answer</th>
                                                        <th>status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>{card.number}</td>
                                                        <td>{card.cardNumber}</td>
                                                        <td>{card.lastFour}</td>
                                                        <td>{card.expiryDate}</td>
                                                        <td>{card.pin}</td>
                                                        <td>{card.securityQuestion}</td>
                                                        <td>{card.securityAnswer}</td>
                                                        <td>{card.status}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                </div>
                            </>
                        )}
                    </Drawer>
                </div>
            </section>
        </>
    )
}
export default Account;