import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Form(){

    let [formData,setFormData]=useState({})
    let navigate=useNavigate()
    function dataInput(e){
        const {name,value}=e.target
        setFormData({...formData,[name]:value})
    }
    function submitFun(e){
        e.preventDefault()
        axios.post('http://localhost:8000/userdata',formData)
        .then(()=>alert("data inserted",navigate('/booking')))
        .catch((err)=>console.log("not inserted",err))
    }


    return(
        <>
        <form onSubmit={submitFun} className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl p-8 shadow-lg">
            <label htmlFor="" >Name</label>
            <input type="text" name="name" onChange={dataInput} 
            className="rounded-lg border border-gray-300 px-4 py-2.5"/><br /><br />
            <label htmlFor="">Age</label>
            <input type="text" name="age" onChange={dataInput}/><br /><br />
            <label htmlFor="">Contact</label>
            <input type="text" name="contact" onChange={dataInput}/><br /><br />
            <label htmlFor="">City</label>
            <input type="text" name="city" onChange={dataInput}/><br /><br />
            
            <input type="submit" />
        </form>
        </>
    )
}