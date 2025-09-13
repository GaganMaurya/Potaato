import React, { useState } from "react";
import { assets } from "../assets/admin_assets/assets.js";
import { toast } from "react-toastify";
import axios from "axios";

const Add = () => {
  const [image, setImage] = useState(false);
  const [name, setname] = useState("");
  const [des, setdes] = useState("");
  const [price, setprice] = useState("");
  const [category, setcategory] = useState("");

  const SubmitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("des", des);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("image", image); // this is the file

    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/food/add",
        formData
      );
  
        setname("");
        setcategory("");
        setprice("");
        setImage(false);
        toast("Food Added");
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
    }
  };

  return (
    <div className="p-12 ">
      <form onSubmit={SubmitHandler} className="flex flex-col gap-5 ">
        <div className="">
          <p className="mb-3">Upload Image</p>
          <label htmlFor="image" className="cursor-pointer">
            <img
              className="h-25 rounded-sm"
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt="image"
            ></img>
            <input
              className="mt-2"
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
            ></input>
          </label>
        </div>

        <div>
          <p>Product Name</p>
          <input
            onChange={(e) => setname(e.target.value)}
            className="outline-1 w-full rounded-sm py-1 px-1 mt-3"
            type="text"
            value={name}
            name="name"
            placeholder="Type here"
          ></input>
        </div>

        <div>
          <p>Product Description</p>
          <textarea
            className="outline-1 w-full rounded-sm py-1 px-2 mt-3"
            onChange={(e) => setdes(e.target.value)}
            value={des}
            name="description"
            rows="6"
            placeholder="Write content here"
            required
          ></textarea>
        </div>

        <div className="flex gap-8">
          <div>
            <p>Product Category</p>
            <select
              onChange={(e) => setcategory(e.target.value)}
              name="category"
              className="outline-1 rounded-sm py-1 px-1 mt-3 bg-black"
            >
              <option>"Salad"</option>
              <option>"Rolls"</option>
              <option>"Deserts"</option>
              <option>"Sandwich"</option>
              <option>"Cake"</option>
              <option>"Pure Veg"</option>
              <option>"Pasta"</option>
              <option>"Noodles"</option>
            </select>
          </div>
          <div>
            <p>Product Price</p>
            <input
              onChange={(e) => setprice(e.target.value)}
              value={price}
              className="outline-1 rounded-sm py-1 px-1 mt-3"
              type="Number"
              name="price"
              placeholder="$20"
            ></input>
          </div>
        </div>

        <button
          className="outline-1 rounded-sm py-1 cursor-pointer px-1 mt-3 bg-white text-black"
          type="submit"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default Add;
