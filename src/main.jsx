import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { BookingProvider } from "./backendProcesses/bookingContext"
import { AuthProvider } from "./backendProcesses/authContext"
import App from "./App.jsx"
import "./index.css"

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <BookingProvider>
                    <App />
                </BookingProvider>
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
)