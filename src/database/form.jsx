import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form() {
    const [formData, setFormData] = useState({});
    const navigate = useNavigate();

    function dataInput(e) {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    function submitFun(e) {
        e.preventDefault();

        axios.post("http://localhost:8000/userdata", formData)
            .then(() => {
                alert("Data inserted");
                navigate("/booking");
            })
            .catch((err) => console.log("Not inserted", err));
    }

    return (
        <form onSubmit={submitFun} className="mx-auto flex w-full max-w-md flex-col gap-3 rounded-2xl bg-cornsilk-600 p-8 shadow-lg">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="john" name="name" onChange={dataInput} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5" />

            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="john@example.com" name="email" onChange={dataInput} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5" />

            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="********" name="password" onChange={dataInput} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5" />

            <label htmlFor="age">Age</label>
            <input id="age" type="number" placeholder="21" name="age" onChange={dataInput} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5" />

            <label htmlFor="contact">Contact</label>
            <input id="contact" type="tel" placeholder="+91 9876543210" name="contact" onChange={dataInput} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5" />

            <label htmlFor="city">City</label>
            <input id="city" type="text" placeholder="delhi" name="city" onChange={dataInput} className="rounded-lg border border-olive-leaf-300 px-4 py-2.5" />

            <input type="submit" value="Create Account" className="mt-4 cursor-pointer rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600" />
        </form>
    );
}