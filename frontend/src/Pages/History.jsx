import React, { useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";



function History() {
  const [clients, setClients] = useState([]);

  // Fetch data from server
  const fetchClients = async () => {
    const res = await fetch("http://localhost:5000/clients");
    const data = await res.json();
    setClients(data);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // Delete client
  const handleDelete = async (id) => {
    const res = await fetch(`http://localhost:5000/clients/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      alert("Client deleted!");
      fetchClients();
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold text-primary">Client Details History</h2>
      {clients.length === 0 ? (
        <h5 className="text-center text-muted">No client data available.</h5>
      ) : (
        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Bride Name</th>
              <th>Groom Name</th>
              <th>Contact</th>
              <th>Email</th>
              <th>City</th>
              <th>Date</th>
              <th>Guests</th>
              <th>Budget</th>
              <th>Theme</th>
              <th>Services</th>
              <th>Plan</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client, index) => (
              <tr key={client.id}>
                <td>{index + 1}</td>
                <td>{client.brideName}</td>
                <td>{client.groomName}</td>
                <td>{client.contact}</td>
                <td>{client.email}</td>
                <td>{client.city}</td>
                <td>{client.date}</td>
                <td>{client.guests}</td>
                <td>{client.budget}</td>
                <td>{client.theme}</td>
                <td>{client.services}</td>
                <td>{client.plan}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(client.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default History;
