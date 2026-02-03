import React, { useState } from "react";
import ProductItem from "./ProductItem";

const Shop = () => {

  let [product, setproduct] = useState({
    name: "iPhone7",
    price: 10000,
    description: "8GB RAM with 128GB",
  });

  return (
    <div>
      <h1> Welcome to My Shop </h1>
      <ProductItem product = { product } />
    </div>
  );
};

export default Shop;

//{}--curly braces la pass panrathu ngurathu than object literal prosp is object one of key and value pair
//{product}--key name product value athu state la irukura product
