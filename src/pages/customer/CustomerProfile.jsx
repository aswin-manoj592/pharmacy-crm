function CustomerProfile() {
  const customer = JSON.parse(localStorage.getItem("customer"));

  return (
    <div className="card">
      <h3>My Profile</h3>
      <p><b>Name:</b> {customer.name}</p>
      <p><b>Phone:</b> {customer.phone}</p>
      <p><b>Doctor:</b> {customer.doctor}</p>
      <p><b>Last Visit:</b> {customer.lastVisit}</p>
    </div>
  );
}

export default CustomerProfile;
