import { SideBar } from '../components/sideBar';
import { LogOut } from '../components/logOut';

function Settings(){
    return(
        <>
            <section>
                <div className="container">
                    <SideBar/>
                    <div className="mainBody">
                        <LogOut userName="Admin" userInitial="A" />
                    </div>
                </div>
            </section>
        </>
    )
}
export default Settings