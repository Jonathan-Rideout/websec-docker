import "./app.css";
import {useEffect, useState} from "react";
import {useParams} from "react-router";

function Dashboard() {
    const [user, setUser] = useState({username: "user", password: "", uid: -1, secretdata: "loading..."})
    const { userId } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(
                "http://localhost:3001/user",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        uid: userId,
                    })
                }
            );

            const result = await response.json();

            console.log(result)

            setUser(result)
        }

        fetchData();
    }, [userId])

    return (
        <div className="Dashboard">
        </div>
    );
}

export default Dashboard;