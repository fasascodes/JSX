import React from "react";
import product from "../product";

function Price() {
  return (
    <h3 className="text-success">
      {product.price}
    </h3>
  );
}

export default Price;