import { createContext, useContext, useState } from "react"

let AuthContext=createContext()

export function AuthProvider({children}){

let [user,userFun]=useState(JSON.parse(localStorage.getItem("user")))

function login(userData){
    userFun(userData)
    localStorage.setItem("user",JSON.stringify(userData))
}

function logout(){
    userFun(null)
    localStorage.removeItem("user")
}

return(
    <AuthContext.Provider value={{user,login,logout}}>
        {children}
    </AuthContext.Provider>
)
}

export function useAuth(){
    return useContext(AuthContext)
}