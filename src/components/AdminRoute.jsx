<Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminDashboard />
    </AdminRoute>
  }
/>

<Route
  path="/manage-cities"
  element={
    <AdminRoute>
      <ManageCities />
    </AdminRoute>
  }
/>

<Route
  path="/manage-complaints"
  element={
    <AdminRoute>
      <ManageComplaints />
    </AdminRoute>
  }
/>