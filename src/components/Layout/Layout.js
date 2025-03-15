import React from "react";
import Navbar from "../Navbar/Navbar";
import "./Layout.scss";

function Layout({ children, ...props }) {
  return (
    <div className="layout" data-test-id="layout">
      <Navbar {...props} />
      <main className="container">{children}</main>
    </div>
  );
}

export default Layout;
