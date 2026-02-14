const Dashboard = ({ products }) => {
  const totalProducts = products.length;
  const lowStockCount = products.filter(p => p.quantity < 10).length;

  return (
    <div className="dashboard">
      <h3>Dashboard</h3>

      <div className="cards">
        <div className="card highlight">
          <h4>Total Products</h4>
          <p>{totalProducts}</p>
        </div>

        <div className="card warning">
          <h4>Low Stock Items</h4>
          <p>{lowStockCount}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;