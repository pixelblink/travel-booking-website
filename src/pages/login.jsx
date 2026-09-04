import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import { useAuth } from "../backendProcesses/authContext"
import { useBooking } from "../backendProcesses/bookingContext"

function Login(){

let [formData,formDataFun]=useState({})
let navigate=useNavigate()
let {login}=useAuth()
let {booking}=useBooking()

function fun(e){
    const {name,value}=e.target
    formDataFun({...formData,[name]:value})
}

function submitFun(submitVar){
    submitVar.preventDefault()

    if(!formData.email || !formData.password){
        alert("Please enter email and password")
        return
    }

    if(!formData.email.includes("@") || !formData.email.includes(".")){
        alert("Please enter a valid email")
        return
    }

    axios.get("http://localhost:3000/userdata")
    .then((response)=>{
        let user=response.data.find((e)=>{ //find tried to find if the user given email and pass exists or not 
            return e.email===formData.email && e.password===formData.password
        })

        if(user){
            login(user)
            alert("Login successful")

            if(booking){
                navigate("/confirmation")
            }
            else{
                navigate("/booking")
            }
        }
        else{
            alert("Invalid email or password")
        }
    })
    .catch(()=>{
        alert("Something went wrong")
    })
}

return(
    <>
        <section className="flex min-h-[90vh] flex-col items-center justify-center gap-10 bg-cornsilk-500 px-5 py-12 sm:px-8 lg:flex-row lg:gap-16">

            <div className="w-full max-w-md">
                <h1 className="text-3xl font-semibold text-black-forest-500">Log in to your account</h1>
                <br />

                <form onSubmit={submitFun}>

                    <h1 className="font-semibold">Email</h1>
                    <input type="email" name="email" placeholder="john@example.com" onChange={fun} className="mt-[8px] w-full rounded-[5px] border p-[7px]"/>

                    <br />
                    <br />

                    <h1 className="font-semibold">Password</h1>
                    <input type="password" name="password" placeholder="********" onChange={fun} className="mt-[10px] w-full rounded-[5px] border p-[7px]"/>

                    <br />

                    <button type="submit" className="mt-[8px] w-full rounded-[5px] bg-black-forest-500 p-[7px] text-sunlit-clay-500">Submit</button>

                </form>

                <br />
                <br />

                <h1 className="text-center text-xs">
                    Don't have account? <span className="text-sunlit-clay-500"><Link to="/signup">Sign up</Link></span>
                </h1>
            </div>

            <div>
                <img src="/loginMeme.png" alt="" className="h-auto max-h-96 w-full max-w-md object-contain lg:h-125"/>
            </div>

        </section>
    </>
    )
}

export default Login
