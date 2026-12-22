import { useState, useEffect } from 'react';
import { SideBar } from '../components/sideBar';
import { Drawer } from '../components/drawer'
import {Btn} from '../components/button'
import { LogOut } from '../components/logOut';
import { InputGroup } from '../components/inputGroup';

function Knowledge(){
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [question,setQuestion] = useState("");
    const [answer,setAnswer] = useState("");
    const [knowledge,setKnowledge] = useState([]);
        const fetchKnowledge = async()=>{
        try{
            const res = await fetch("http://localhost:3001/knowledge",
                {credentials:"include"}
            );
            const data = await res.json();
            setKnowledge(data);
        }catch(err){console.log("Knowledge Fetch Error:",err);}
    };
    useEffect(()=>{
        fetchKnowledge();
    },[]);
    const addKnowledge = async()=>{
        if(!question || !answer){
            alert("Question and Answer required");
            return;
        }
        try{
            const res = await fetch(
                "http://localhost:3001/knowledge",{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    credentials:"include",
                    body:JSON.stringify({question, answer})
                }
            );
            const data = await res.json();
            if(data.success){
                setKnowledge([data.knowledge, ...knowledge]);
                setQuestion("");
                setAnswer("");
                setIsDrawerOpen(false);
            }
        }catch(err){console.log("Add Knowledge Error:",err); }
    };
    const deleteKnowledge = async(id)=>{
        const res = await fetch(`http://localhost:3001/knowledge/${id}`,
            {method:"DELETE",
            credentials:"include"
            }
        );
        const data = await res.json();
        if(data.success){
            setKnowledge(
                knowledge.filter(item=>item._id !== id)
            );
        }
    }
    return(
        <>
            <section>
                <div className="container">
                    <SideBar/>
                    <div className="mainBody">
                        <LogOut userName="Admin" userInitial="A" />         
                        <div className="knowledge">
                            <div className="btnDiv" onClick={() => setIsDrawerOpen(true)}>
                                <Btn svg={<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"></path> <path d="M20 12L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"></path></svg>} text="Add FAQ"/>
                            </div>
                            <div className="questions">
                            {
                                knowledge.length === 0 ? (
                                    <p>No Knowledge Added</p>
                                ) : (
                                    knowledge.map((item)=>(
                                        <div className="box" key={item._id}>
                                            <div className="boxText">
                                                <h5>Question: {item.question}</h5>
                                                <p id="smallP">Answer: {item.answer}</p>
                                            </div>
                                            <div className="btns">
                                                <button><svg style={{width: '2rem'}} viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_3006_12146)"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.75 2.39648V7.64648L21 7.64648V9.14648H14.25L14.25 2.39648L15.75 2.39648Z" fill="#360802" fill-opacity="0.5"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M3 4.64648C3 3.40384 4.00736 2.39648 5.25 2.39648L15.75 2.39648L21 7.64648L21 21.1465C21 22.3891 19.9926 23.3965 18.75 23.3965H15.75V21.8965H19.5L19.5 8.02148L15.375 3.89648L4.5 3.89648L4.5 10.6465H3L3 4.64648Z" fill="#360802" fill-opacity="0.5"></path><circle cx="9.00002" cy="17.3965" r="5.25002" stroke="#360802" stroke-opacity="0.5" stroke-width="1.5"></circle><path d="M4.84991 20.8039L2.15062 23.1942" stroke="#360802" stroke-opacity="0.5" stroke-width="1.5"></path></g><defs><clipPath id="clip0_3006_12146"><rect width="24" height="24" fill="white" transform="translate(0 0.896484)"></rect></clipPath></defs></svg></button>
                                                <button style={{cursor: 'pointer'}} onClick={()=>deleteKnowledge(item._id)}> <svg style={{width: '2.5rem'}} viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_3006_11544)"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.75 6.14648H20.25V7.64648H3.75V6.14648Z" fill="#F73B20"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M9 3.14648H15V4.64648H9V3.14648Z" fill="#F73B20"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M18 6.14648H6V20.3965C6 21.6391 7.00736 22.6465 8.25 22.6465H15.75C16.9926 22.6465 18 21.6391 18 20.3965V6.14648ZM16.5 7.64648H7.5V21.1465H16.5V7.64648Z" fill="#F73B20"></path></g><defs><clipPath id="clip0_3006_11544"><rect width="24" height="24" fill="white" transform="translate(0 0.896484)"></rect></clipPath></defs></svg> </button>
                                            </div>
                                        </div>
                                    ))
                                )
                            }
                            </div>
                        </div>
                    </div>
                    <Drawer isOpen={isDrawerOpen} onClose={()=>setIsDrawerOpen(false)} title="Add New Knowledge">
                        <div className="info">
                            <InputGroup type="text" id="question" label="Question" value={question} onChange={(e)=>setQuestion(e.target.value)}/>
                            <div className="input">
                                <div className="inputField">
                                    <textarea id="answer" placeholder=" " value={answer} onChange={(e)=>setAnswer(e.target.value)}/>
                                    <label htmlFor="answer"> Answer</label>
                                </div>
                            </div>
                            <Btn svg={<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 4V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" /> <path d="M20 12L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" /></svg>}text="Save FAQ" onClick={() => addKnowledge(true)}/>
                        </div>
                    </Drawer>
                </div>
            </section>
        </>
    )
}
export default Knowledge