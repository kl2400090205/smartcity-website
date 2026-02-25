import React from "react";
import Navbar from "./Navbar";

function AdminLayout({ children, logout, role }) {
  return (
    <>
      <Navbar logout={logout} role={role} />
      <div style={{ marginTop: "100px" }}>
        {children}
      </div>
    </>
  );
}

export default AdminLayout;