import "./app.css";
import { useNavigate } from 'react-router';

function App() {
    const navigate = useNavigate();

    const handleSubmit = async (event: any) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const data = {
            username: formData.get("username"),
            hpassword: formData.get("password")
        };

        //console.log(data);

        try {
            const response = await fetch(
                "http://localhost:3001/login",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (response.ok) {
                navigate('/dashboard');
            }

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
