import { useState, type SubmitEvent } from "react";
import { useAuth } from "../auth/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "../auth/AuthLayout";

export function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            await register(email, password);
            navigate("/");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Registration failed.");
        }
    }

    return (
        <AuthLayout title="Register">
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

                <p className="text-sm text-center pb-2">Already have an account?{" "}<Link to="/login" className="font-medium">Sign in</Link></p>
                { error && <p className="text-sm">{error}</p>}
            </form>
        </AuthLayout>
    );
}