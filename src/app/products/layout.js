import React from "react";
import ProductBanner from "./_components/ProductBanner";

const layout = ({ children }) => {
  return (
    <div>
      <ProductBanner />
      {children}
    </div>
  );
};

export default layout;
