import React, { useEffect, useState } from "react";
import { assets } from "../assets/frontend_assets/assets.js";
import axios from "axios";
import { toast } from "react-toastify";

const List = () => {
  const [info, setinfo] = useState({});
   
  const url = "http://localhost:4000/images/"
   const getdata = async()=>{
        const {data} = await axios.get("http://localhost:4000/api/food/list")
        setinfo(data.food)
        console.log(info)
        
   }
  
   const deleteItem = async(id)=>{
      const {data} = await axios.post("http://localhost:4000/api/food/remove" , 
        {id : id}
      )

      console.log(data)
      if(data.success){
        toast.success("data deleted")
        getdata()
      }else {
        toast.error("something went wrong")
      }

   }
  
    

  return (
    <div className="p-6">
      <div className="flex gap-5">
        <p className="text-3xl">All Food Items</p>
        <img className="invert h-7 hover:scale-110 cursor-pointer" onClick={getdata} src="/refresh.png"></img>
      </div>
      <div>
        {Object.keys(info).length > 0 ? <div>
          {
            info.map((item , index)=>(
              <div key={index} className="border mt-8 mb-4 relative p-2">
                  <p>Item : {index +1}</p>
                  <p>Name : {item.name}</p>
                  <p>Price:  ${item.price}</p>
                  <p>Category : {item.category}</p>
                  <p>Description: {item.des}</p>
                  <img className="h-20 w-20 bg-cover" src={`${url}` + item.image}></img>
                  <img onClick={()=>deleteItem(item._id)} className="invert absolute top-5 right-5 cursor-pointer" src={assets.cross_icon}></img>
              </div>
            ))
          }
        </div> : <div>
          <p className="mt-8"> No list available , try to refresh</p>
        </div>}
      </div>
     
      
    </div>
  );
};

export default List;
