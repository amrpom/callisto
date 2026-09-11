import { useState, type SubmitEvent } from "react";
import { useAuth } from "../auth/AuthContext";
import { AuthLayout } from "../auth/AuthLayout";
import { Link, useNavigate } from "react-router-dom";

export function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            await login(email, password);
            navigate("/");
        } catch {
            setError("Invalid email or password.");
        }
    }

    return (
        <AuthLayout title="Sign in">
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium mb-1 text-left">Email</label>
                    <input value={email} 
                        onChange={e => setEmail(e.target.value)} 
                        type="email" 
                        placeholder="Email" 
                        className="w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:border-transparent"/>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 text-left">Password</label>
                    <input value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        type="password" 
                        placeholder="Password" 
                        className="w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:border-transparent"/>
                </div>
                <button type="submit" className="w-full text-white py-1 rounded-md font-medium cursor-pointer">Continue</button>

                <p className="text-sm text-center pb-2">Don't have an account?{" "}<Link to="/register" className="font-medium">Create one</Link></p>
                { error && <p className="text-sm">{error}</p>}
            </form>
        </AuthLayout>
    );
}