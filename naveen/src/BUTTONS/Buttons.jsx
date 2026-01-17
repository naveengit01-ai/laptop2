import { useState } from "react";
import { Home } from "./HOME_PAGE/Home";
import { Cart } from "./Cart/Cart";
import { Orders } from "./Orders/Orders";

export function Buttons(){
    const [activepage,setActivepage]=useState("home");
    return(
        <div>
            <button onClick={()=>{setActivepage("home")}}>Home</button>
            <button onClick={()=>{setActivepage("cart")}}>Cart</button>
            <button onClick={()=>{setActivepage("orders")}}>Orders</button>
            {activepage==="home"&&<Home />}
            {activepage==="cart"&&<Cart />}
            {activepage==="orders"&&<Orders />}
        </div>
    )
}