import React from "react";
import product from "../product";

function Name() {
  return (
    <h2 className="text-primary fw-bold">
      {product.name}
    </h2>
  );
}

export default Name;