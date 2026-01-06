import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Form from "../pages/form/form";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Form />,
  },
]);
const Routes = () => {
  return router;
};
export default Routes;
