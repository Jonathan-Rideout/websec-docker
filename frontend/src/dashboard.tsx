import "./App.css";
import {useEffect, useState} from "react";

function Dashboard() {
    //const [user, setUser] = useState({username: "user", password: "", uid: -1, secretdata: "loading..."})

    useEffect(() => {
        /*function getCookie(name) {
            const cookies = document.cookie.split("; ");

            const cookie = cookies.find(row =>
                row.startsWith(name + "=")
            );

            return cookie
                ? decodeURIComponent(cookie.split("=").slice(1).join("="))
                : null;
        }*/
        console.log(document.cookie);

        //setUser(getCookie("user "));
    })

    return (
        <div className="Dashboard">
        </div>
    );
}

export default Dashboard;