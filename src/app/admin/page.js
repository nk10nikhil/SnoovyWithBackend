export default function AdminDashboard() {
  return (
    <div>
       <h2 className="text-2xl font-bold mb-6">Overview</h2>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 shadow-sm border border-gray-100">
             <h3 className="text-gray-500 text-sm uppercase">Total Sales</h3>
             <p className="text-3xl font-bold mt-2">$12,345</p>
          </div>
          <div className="bg-white p-6 shadow-sm border border-gray-100">
             <h3 className="text-gray-500 text-sm uppercase">Total Orders</h3>
             <p className="text-3xl font-bold mt-2">123</p>
          </div>
          <div className="bg-white p-6 shadow-sm border border-gray-100">
             <h3 className="text-gray-500 text-sm uppercase">Products</h3>
             <p className="text-3xl font-bold mt-2">45</p>
          </div>
       </div>
    </div>
  );
}
