import { httpClient } from "./httpClient";

export const authAPI = {
    login : (username : string, password : string) => 
        httpClient("/auth/login", {
            method: "POST",
            body: JSON.stringify({ 
                username, password
            })
        }),
    addUser : (username : string) => 
        httpClient("/auth/user", {
            method : "POST",
            body : JSON.stringify({
                username
            })
        }),
    getUsers : () => 
        httpClient("/auth/user",{
            method : "GET"
        })
}