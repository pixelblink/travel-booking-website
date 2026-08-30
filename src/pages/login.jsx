import { Link } from "react-router-dom"



function Login(){
  return(
    <>
    
    <section className="flex justify-center items-center h-[100vh] gap-16 ">
        <div>
          <h1 className="text-3xl font-semibold">Log in to your account</h1>
          <br />
        <form action="submit" className="">
            <h1 className="font-semibold">Email</h1>
            <input type="email" name="" placeholder="john@example.com" id="" className="rounded-[5px] border mt-[8px] p-[7px] w-full" />
            <br />
            <br />
            <h1 className="font-semibold">Password</h1>
            <input type="password" name="" placeholder="********" id="" className="rounded-[5px] border mt-[10px] p-[7px] w-full" />
        </form>
          <br />
        <button type="submit" className="rounded-[5px] border mt-[8px] p-[7px] w-100 bg-amber-600 text-white">submit</button>
          <br />
          <br />
        <h1 className="text-xs text-center">Don't have account? <span className="text-amber-600"><Link to={"/form"}>Sign up</Link></span></h1>
        </div> 


        <div>
        <img src="1.webp" alt="" className="h-125"/> 
        </div>

        
    </section>
    </>
  )
}
export default Login