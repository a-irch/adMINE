import { httpClient } from "./httpClient";

export const userAPI = {
    getUsers : () => httpClient("/user", {
        method : "GET"
    }),
    addUser : (username: string, role : string) => httpClient("/user", {
        method : "POST", 
        body : JSON.stringify({ username, role })
    }), 
    deleteUser : (userId: number) => httpClient("/user", {
        method: "DELETE",
        body: JSON.stringify({ id : userId})
    }),
    resetPassword : (userId: number) => httpClient("/user/password-reset", {
        method: "POST",
        body: JSON.stringify({ id : userId})
    }),
    changeRole : (username : string, role : string) => httpClient("/user/role", {
        method : "PUT", 
        body : JSON.stringify({ username, newRole : role })
    })
}