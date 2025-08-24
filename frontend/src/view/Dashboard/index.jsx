import React, { Fragment } from "react";
import { Helmet } from "react-helmet";
import Dashboard from "./components/Dashboard";
function index() {
  return (
    <>
      <Fragment>
        <Helmet>
          <title>Dashboard</title>
        </Helmet>
        <Dashboard />
      </Fragment>
    </>
  );
}

export default index;
