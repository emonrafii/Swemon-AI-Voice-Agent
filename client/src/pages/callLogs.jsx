import { useState, useEffect } from "react";
import { SideBar } from '../components/sideBar';
import { LogOut } from '../components/logOut';

function CallLogs(){
    const [collapsed, setCollapsed] = useState(false);
    const [calls,setCalls] = useState([]);
    const [selectedCall,setSelectedCall] = useState(null);
    useEffect(()=>{
        fetch("http://localhost:3001/dashboard/callLogs",{
            credentials:"include"
        })
        .then(res=>res.json())
        .then(data=>{
    console.log("FULL DATA:", data);

    console.log("ACCOUNT DATA:", data[0].account);
            setCalls(data);
            if(data.length > 0){
                setSelectedCall(data[0]);
            }
        })
        .catch(err=>console.log(err));
    },[]);
    return(
        <>
            <section>
                <div className="container">
                    <SideBar collapsed={collapsed} setCollapsed={setCollapsed} />
                    <div className="mainBody">
                        <LogOut userName="Admin" userInitial="A" />
                        <div className="callLogs">
                            <div className="callerList callerBox">
                                <h3 style={{marginBottom: '2.5rem'}}>Caller List</h3>
                                <div className="innnerCallerList">
                                    {
                                        calls.map((call)=>(
                                        <div key={call._id} className={selectedCall?._id === call._id ? "callerPerson active" : "callerPerson"} onClick={()=>setSelectedCall(call)}>
                                            <span><svg viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 17.3975C4.5 16.1548 5.50736 15.1475 6.75 15.1475H17.25C18.4926 15.1475 19.5 16.1548 19.5 17.3975V21.1475H18V16.6475H6L6 21.1475H4.5L4.5 17.3975Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 13.6475C14.4853 13.6475 16.5 11.6327 16.5 9.14746C16.5 6.66218 14.4853 4.64746 12 4.64746C9.51472 4.64746 7.5 6.66218 7.5 9.14746C7.5 11.6327 9.51472 13.6475 12 13.6475ZM12 12.1475C13.6569 12.1475 15 10.8043 15 9.14746C15 7.49061 13.6569 6.14746 12 6.14746C10.3431 6.14746 9 7.49061 9 9.14746C9 10.8043 10.3431 12.1475 12 12.1475Z" fill="currentColor"/></svg></span>
                                            <div>
                                                <h5>{call.phoneNumber}</h5>
                                                <div id="smallP">{call.account?.accountNo || "Unknown Account"}</div>
                                            </div>
                                        </div>
                                    ))
                                    }
                                </div>
                            </div>
                            <div className="callerBody callerBox">
                                <div className="callerBodyHead">
                                    <div className="callerInfo">
                                        <div className="callerAvatar">{selectedCall?.account?.name ?
                                            selectedCall.account.name
                                            .split(" ")
                                            .slice(0,2)
                                            .map(word=>word[0])
                                            .join("")
                                            .toUpperCase() : "NA"}
                                        </div>
                                        <div>
                                            <h3>{selectedCall?.phoneNumber}</h3>
                                            <p id="smallP">{selectedCall?.account?.name || "Unknown User"}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="supportStatus">{selectedCall?.status || "Pending"}</div>
                                </div>
                                <div className="messageContainer">
                                    {
                                    selectedCall?.conversation?.map((msg,index)=>(
                                        <div key={index} className={msg.role==="assistant" ? "message ai" : "message user"}>
                                            <p>{msg.text}</p>
                                            <span>{new Date(msg.time)
                                                    .toLocaleTimeString([],{hour:"2-digit", minute:"2-digit"})
                                                }
                                            </span>
                                        </div>
                                    ))
                                    }
                                </div>
                                <div className="callFooter">
                                    <div>
                                        <b>Duration</b>
                                        <p>{Math.floor((selectedCall?.duration || 0) / 60)} : {String((selectedCall?.duration || 0) % 60).padStart(2,"0")}min</p>
                                    </div>
                                    <div>
                                        <b>Verification</b>
                                        <p>Successful</p>
                                    </div>
                                    <div>
                                        <b>Status</b>
                                        <p>{selectedCall?.status || "Pending"}</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default CallLogs