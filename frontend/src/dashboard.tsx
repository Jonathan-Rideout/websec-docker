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

            console.log("AWAITING.")

            const result = await response.json();

            console.log("RESULT RECEIVED: ", result)

            setUser(result)

            console.log("SET USER: ", user)
        }

        fetchData();
    }, [userId])

    return (
        <div className="Dashboard">
          <h1>{user.username}'s Notes</h1>
          <p>{user.secretdata}</p>
        </div>
    );
}

export default Dashboard;
