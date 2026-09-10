import { useState, type SubmitEvent } from "react";
import { useAuth } from "../auth/AuthContext";

export function Login() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            await login(email, password);
        } catch {
            setError("Login failed.");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
            <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
            <button type="submit">Log in</button>
            { error && <p>{error}</p>}
        </form>
    );
}