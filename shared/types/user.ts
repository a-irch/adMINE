export const ROLES = {
    OPERATOR : "operator",
    ADMIN : "admin"
};

export const ROLES_LIST = Object.values(ROLES)

export interface User { 
    id : number
    username : string
    role : string 
}

export interface PasswordModalData {
    user : string,
    password : string, 
    type : "reset" | "newUser";
}