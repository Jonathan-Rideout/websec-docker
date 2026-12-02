import "./app.css";
import { useNavigate } from 'react-router';

function App() {
    const navigate = useNavigate();

    const handleSubmit = async (event: any) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const data = {
            username: formData.get("username"),
            password: formData.get("password")
        };

        console.log(data);

        try {
            const response = await fetch(
                "http://localhost:3001/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        username: "Jonathan",
                        password: "1234"
                    })
                }
            );

            const result = await response.json();

            if (result['uid']) {
                console.log(result['uid']);

                navigate('/dashboard/'+result['uid']);
            }

            console.log(result);

        } catch (error) {
            console.log("Error:", error);
        }
    };

    return (
        <div className="App">
            <div className="app-login">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="uname">Username</label>
                    <input type="text" id="username" name="username" placeholder="Enter uname"/>
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter password"/>
                    <button>Login</button>
                </form>
            </div>
        </div>
    );
}

export default App;
