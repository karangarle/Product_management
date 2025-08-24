import React, { Fragment } from "react";
import { Helmet } from "react-helmet";
import Product from "./components/Product";

function index() {
  return (
    <div>
      <Fragment>
        <Helmet>
          <title>Product</title>
        </Helmet>
        <Product />
      </Fragment>
    </div>
  );
}

export default index;
