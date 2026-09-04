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

    if(formData.name.trim().length < 2){
        alert("Please enter a valid name")
        return
    }

    if(!formData.email.includes("@") || !formData.email.includes(".")){
        alert("Please enter a valid email")
        return
    }

    if(formData.password.length < 6){
        alert("Password must be at least 6 characters")
        return
    }

    axios.get("http://localhost:3000/userdata")
    .then((response)=>{
        let existingUser=response.data.find((e)=>{
            return e.email===formData.email
        })

        if(existingUser){
            alert("Email already registered")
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
    })
    .catch(()=>{
        alert("Something went wrong")
    })
}

return(
    <>
        <section className="flex min-h-[90vh] flex-col items-center justify-center gap-10 bg-cornsilk-500 px-5 py-12 sm:px-8 lg:flex-row lg:gap-16">

            <div className="w-full max-w-md bg-cornsilk-500 px-2 py-8 text-black-forest-500 sm:px-6 sm:py-20">

                <h1 className="mb-8 text-center text-3xl font-bold sm:text-4xl">Create Your Account</h1>

                <form onSubmit={submitFun} className="mx-auto flex w-full flex-col gap-3 rounded-2xl bg-cornsilk-600 p-6 shadow-lg sm:p-8">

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
                <img src="/loginMeme.png" alt="" className="h-auto max-h-96 w-full max-w-md object-contain lg:h-125"/>
            </div>

        </section>
    </>
    )
}
