import { SideBar } from '../components/sideBar';
import { LogOut } from '../components/logOut';
import {LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip} from "recharts";

function Dashboard(){
    const COLORS = ["#F73A20", "#FFB4A8"];
    const callData = [
        {day:"Mon", calls:20},
        {day:"Tue", calls:35},
        {day:"Wed", calls:28},
        {day:"Thu", calls:45},
        {day:"Fri", calls:50},
        {day:"Sat", calls:30},
        {day:"Sun", calls:40},
    ];
    const responseData = [
        {name:"Success", value:85},
        {name:"Failed", value:15},
    ];
    const questionData = [
        {name:"Balance", count:40},
        {name:"Transaction", count:30},
        {name:"Card", count:20},
        {name:"PIN", count:10},
    ];
    const successData = [
        {month:"Jan", rate:70},
        {month:"Feb", rate:80},
        {month:"Mar", rate:90},
        {month:"Apr", rate:85},
    ];

    return(
        <>
            <section>
                <div className="container">
                    <SideBar/>
                    <div className="mainBody">
                        <LogOut userName="Admin" userInitial="A" />
                        <div className="dashboard">
                            <div className="charts">
                                <div className="chartBox">
                                    <h4>Calls This Month</h4>
                    
                                    <ResponsiveContainer width="100%" height={220}>
                                        <LineChart data={callData}><XAxis dataKey="day"/> <YAxis/><Tooltip/><Line type="monotone" dataKey="calls" stroke="#F73A20" strokeWidth={3}/></LineChart>
                                    </ResponsiveContainer>

                                </div>
                                <div className="chartBox">
                                    <h4>Response Rate</h4>
                                    
                                    <ResponsiveContainer width="100%" height={220}>
                                        <PieChart>
                                            <Pie data={responseData} dataKey="value" nameKey="name" outerRadius={80}label>
                                                {responseData.map((item,index)=>(<Cell key={index} fill={COLORS[index]}/>))}
                                            </Pie>
                                            <Tooltip/>
                                        </PieChart>
                                    </ResponsiveContainer>

                                </div>
                                <div className="chartBox">
                                    <h4>Most Asked Question</h4>
                                    
                                    <ResponsiveContainer width="100%" height={220}>
                                        <BarChart data={questionData}><XAxis dataKey="name"/><YAxis/> <Tooltip/> <Bar dataKey="count" fill="#F73A20"/></BarChart>
                                    </ResponsiveContainer>

                                </div>
                                <div className="chartBox">
                                    <h4>Success Rate</h4>
                                    <ResponsiveContainer width="100%" height={220}>
                                        <LineChart data={successData}>
                                            <XAxis dataKey="month"/><YAxis/><Tooltip/><Line type="monotone" dataKey="rate" stroke="#F73A20" strokeWidth={3}/>
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Dashboard