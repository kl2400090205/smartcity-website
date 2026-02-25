import AdminLayout from "../components/AdminLayout";

const AdminComplaints = () => {
  return (
    <AdminLayout>
      <h2>Citizen Complaints</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>User</th>
            <th>Issue</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ravi</td>
            <td>Water leakage</td>
            <td>Pending</td>
            <td>
              <button>Resolve</button>
              <button>Reject</button>
            </td>
          </tr>
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default AdminComplaints;