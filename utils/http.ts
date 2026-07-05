import axios from "axios"

const baseURL = process.env.EXPO_PUBLIC_API_URL;

if (!baseURL) throw new Error("Server URL not found in process environment")

export const http = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json'
    }
})