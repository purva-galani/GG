export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-center">Our Services</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">For Brands</h3>
            <ul className="space-y-3 text-gray-300">
              <li>🎯 Brand Ambassador Programs</li>
              <li>📱 Field Marketing Campaigns</li>
              <li>🏢 Event Marketing & Activations</li>
              <li>📊 Market Research & Insights</li>
              <li>🌟 Product Launch Campaigns</li>
            </ul>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold mb-4 text-green-400">For Ambassadors</h3>
            <ul className="space-y-3 text-gray-300">
              <li>💰 Competitive Compensation</li>
              <li>📚 Training & Development</li>
              <li>🚀 Career Advancement</li>
              <li>⏰ Flexible Scheduling</li>
              <li>🏆 Performance Bonuses</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}