import "./app.css";
import {useEffect, useState} from "react";
import {useParams, useNavigate} from "react-router";

function Dashboard() {
    const [user, setUser] = useState({username: "user", uid: -1, secretdata: "loading..."})
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(
                "http://localhost:3001/user",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                }
            );

            console.log("AWAITING.")

            const result = await response.json();

            console.log("RESULT RECEIVED: ", result)

            setUser(result)

            console.log("SET USER: ", user)
        }

        fetchData();
    }, [navigate])

    return (
        <div className="Dashboard">
          <h1>{user.username}'s Notes</h1>
          <p>{user.secretdata}</p>
        </div>
    );
}

export default Dashboard;
