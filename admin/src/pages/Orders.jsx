import React from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { assets } from "../assets/admin_assets/assets";

const Orders = () => {
  const [orders, setorders] = useState([]);
  const url = "http://localhost:4000";

  const fetchAllorders = async () => {
    const fetchdata = await axios.get(url + "/api/order/list");
    if (fetchdata.data.success) {
      setorders(fetchdata.data.data);
      console.log(fetchdata.data.data);
    } else {
      toast.error("Errror");
    }
  };

  const updateOrderStatus = async(e , orderId)=>{
    const {data} = await axios.post(url + "/api/order/status" , {orderId , status : e.target.value})
    if(data.success){
      fetchAllorders()
    }
  }

  useEffect(() => {
    fetchAllorders();
  }, []);

  return (
    <div className="w-full  p-12 text-sm ">
      <h1 className="text-3xl mb-4 ">Order Page</h1>
      <div>
        {orders.map((order, index) => (
          <div
            key={index}
            className="md:flex gap-2 justify-between border mb-6 py-4 px-4 items-center rounded-sm"
          >
            <img className="h-12" src={assets.parcel_icon}></img>
            <div className="w-full max-md:flex max-md:flex-col md:flex gap-4 md:justify-evenly md:items-center">
            <div className="md:w-1/4">
                <p>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.quantity + " ,";
                  }
                })}
              </p>
            </div>
             

              <div>
              <p className="text-xl font-semibold">Address:-</p>
                <p>{order.address.firstname + " " + order.address.lastname}</p>
                <p>{order.address.street + ", "}</p>
                <p>{order.address.city + ", "}</p>
                <p>{order.address.state + ", "}</p>
                <p>{order.address.country + ", "}</p>
                <p>{order.address.zipcode + ", "}</p>
                <div>
                  <p>Phone no: {order.address.phone + ", "}</p>
                </div>
              </div>

              <p>Total Items :- {order.items.length}</p>
              <p>Total amount :- ${order.amount}</p>
              <select className="bg-black w-40" onChange={(e)=>updateOrderStatus(e , order._id)} value={order.status}>
                <option>Food Processing</option>
                <option>Out For Delievery</option>
                <option>Deliverd</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
