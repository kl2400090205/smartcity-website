import AdminLayout from "../components/AdminLayout";

const AdminCities = () => {
  return (
    <AdminLayout>
      <h2>Manage Cities</h2>

      <button style={{ marginBottom: "20px" }}>Add City</button>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>City Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Chennai</td>
            <td>
              <button>Edit</button>
              <button>Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default AdminCities;