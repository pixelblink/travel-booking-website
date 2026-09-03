import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

export default function Signup(){

let [formData,formDataFun]=useState({})
let navigate=useNavigate()

function fun(e){
    const {name,value}=e.target
    formDataFun({...formData,[name]:value})
}

function submitFun(submitVar){
    submitVar.preventDefault()

    if(!formData.name || !formData.email || !formData.password){
        alert("Please fill all the fields")
        return
    }

    axios.post("http://localhost:3000/userdata",formData)
    .then(()=>{
        alert("Account created successfully")
        navigate("/login")
    })
    .catch(()=>{
        alert("Something went wrong")
    })
}

return(
    <>
        <section className="flex h-[90vh] items-center justify-center gap-16 bg-cornsilk-500">

            <div className="bg-cornsilk-500 px-6 py-20 text-black-forest-500">
                <h1 className="mb-8 text-center text-4xl font-bold">Create Your Account</h1>

                <form onSubmit={submitFun} className="mx-auto flex w-full max-w-md flex-col gap-3 rounded-2xl bg-cornsilk-600 p-8 shadow-lg">

                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" name="name" onChange={fun} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5 outline-none focus:border-sunlit-clay-500"/>

                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" onChange={fun} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5 outline-none focus:border-sunlit-clay-500"/>

                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" name="password" onChange={fun} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5 outline-none focus:border-sunlit-clay-500"/>

                    <input type="submit" value="Create Account" className="mt-4 cursor-pointer rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600"/>

                </form>
            </div>

            <div>
                <img src="/loginMeme.png" alt="" className="h-125"/>
            </div>

        </section>
    </>
    )
}