import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"

function Login(){

let [formData,formDataFun]=useState({})
let navigate=useNavigate()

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

    axios.get("http://localhost:3000/userdata")
    .then((response)=>{
        let user=response.data.find((e)=>{ //find tried to find if the user given email and pass exists or not 
            return e.email===formData.email && e.password===formData.password
        })

        if(user){
            alert("Login successful")
            navigate("/confirmation")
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
        <section className="flex h-[90vh] items-center justify-center gap-16 bg-cornsilk-500">

            <div>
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

                    <button type="submit" className="mt-[8px] w-100 rounded-[5px] bg-black-forest-500 p-[7px] text-sunlit-clay-500">Submit</button>

                </form>

                <br />
                <br />

                <h1 className="text-center text-xs">
                    Don't have account? <span className="text-sunlit-clay-500"><Link to="/signup">Sign up</Link></span>
                </h1>
            </div>

            <div>
                <img src="/loginMeme.png" alt="" className="h-125"/>
            </div>

        </section>
    </>
    )
}

export default Login