export default function Dashboard() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="text-center py-16 px-6 bg-gradient-to-b from-indigo-50 to-white">
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-700">
          Welcome to <span className="text-indigo-600">TechBuild</span>
        </h1>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          We specialize in high-quality hardware and paint products for your building and renovation needs.  
          Explore our wide range of materials and finishes designed for professionals and homeowners alike.
        </p>
      </section>

      {/* Hardware Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1605690640592-0a5b2e82f221?auto=format&fit=crop&w=800&q=80"
              alt="Hardware tools"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">High-Quality Hardware Tools</h2>
            <p className="text-gray-600 leading-relaxed">
              Discover durable and reliable hardware for construction, repair, and maintenance.
              Our products include power tools, hand tools, plumbing fixtures, and electrical supplies —
              all tested to deliver maximum performance.
            </p>
            <ul className="text-gray-700 list-disc pl-5 space-y-1">
              <li>Drills, hammers, screwdrivers, and wrenches</li>
              <li>Power tools from trusted brands</li>
              <li>Complete range of fittings and fasteners</li>
              <li>Available for bulk and retail orders</li>
            </ul>
            <a
              href="/hardware"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              🛒 Shop Hardware
            </a>
          </div>
        </div>
      </section>

      {/* Paints Section (Zig-Zag Reverse) */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Premium Paints & Finishes</h2>
            <p className="text-gray-600 leading-relaxed">
              Transform your spaces with vibrant colors and long-lasting paint quality.
              Our paints are formulated to provide excellent coverage, smooth texture, and superior durability.
            </p>
            <ul className="text-gray-700 list-disc pl-5 space-y-1">
              <li>Interior and exterior wall paints</li>
              <li>Weather-resistant coatings</li>
              <li>Eco-friendly and low-odor options</li>
              <li>Wide palette of shades to choose from</li>
            </ul>
            <a
              href="/paints"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              🎨 Shop Paints
            </a>
          </div>

          {/* Image */}
          <div className="order-1 md:order-2 relative">
            <img
              src="https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80"
              alt="Paint colors"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="text-center py-20 bg-indigo-600 text-white">
        <h2 className="text-3xl font-semibold mb-4">
          Ready to Build or Redecorate?
        </h2>
        <p className="text-indigo-100 mb-8 text-lg">
          Explore our wide range of hardware and paint products to bring your project to life.
        </p>
        <div className="flex justify-center space-x-4">
          <a
            href="/hardware"
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-100"
          >
            Shop Hardware
          </a>
          <a
            href="/paints"
            className="bg-indigo-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700"
          >
            Shop Paints
          </a>
        </div>
      </section>
    </div>
  );
}
