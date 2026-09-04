import { createContext, useContext, useState } from "react"

let BookingContext=createContext()

export function BookingProvider({children}){

let [booking,bookingFun]=useState(null)

return(
    <BookingContext.Provider value={{booking,bookingFun}}>
        {children}
    </BookingContext.Provider>
)
}

export function useBooking(){
    return useContext(BookingContext)
}