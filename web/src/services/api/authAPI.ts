import { httpClient } from "./httpClient";

export const authAPI = {
    login : (username : string, password : string) => 
        httpClient("/auth/login", {
            method: "POST",
            body: JSON.stringify({ 
                username, password
            })
        }),
    ChangePassword : (
        username : string, 
        oldPassword : string, 
        newPassword : string
    ) => httpClient("/auth/change-password", {
        method : "POST", 
        body : JSON.stringify({
            username, oldPassword, newPassword
        })
    })
}