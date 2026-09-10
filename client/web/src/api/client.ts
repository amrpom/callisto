import { jwtDecode } from "jwt-decode";

interface AccessTokenClaims {
    sub: string; // id
    email: string;
    exp: number;
    jti: string; // stops token from being replayed
}

const API_BASE = "http://localhost:5001/api";
let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
    accessToken = token;
}

export function decodeAccessToken(token: string): AccessTokenClaims {
    return jwtDecode<AccessTokenClaims>(token);
}

// so I'm not redoing headers in each request
export async function apiFetch(path: string, options: RequestInit = {}) {
    const res = await fetch(`${API_BASE}${path}`, 
        { ...options,
            headers: {
                "Content-Type": "application/json",
                ...(accessToken ? { Authorization: `Bearer ${accessToken}`} : {}),
                ...options.headers
            },
            credentials: "include" // includes cookies, TLS certs, auth headers w user/pass
        }
    );
    return res;
}