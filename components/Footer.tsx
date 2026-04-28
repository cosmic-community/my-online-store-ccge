export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">My Online Store</h3>
            <p className="text-sm">Quality products, exceptional service.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>Products</li>
              <li>Categories</li>
              <li>Reviews</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Connect</h4>
            <p className="text-sm">© {new Date().getFullYear()} My Online Store. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}