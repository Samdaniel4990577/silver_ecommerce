function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-linear-to-br from-gray-100 to-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-6">
            About Silvorn
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Crafting timeless silver jewelry with passion and precision since 2020
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Silvorn was born from a passion for creating beautiful, meaningful jewelry that stands the test of time. Founded in 2020, we started as a small workshop dedicated to the art of silver craftsmanship.
                </p>
                <p>
                  Our journey began with a simple belief: that every piece of jewelry should tell a story, reflect personal style, and be crafted with the utmost care and attention to detail. We work exclusively with 925 sterling silver, ensuring purity and durability in every creation.
                </p>
                <p>
                  Today, Silvorn has grown into a trusted name in silver jewelry, serving customers worldwide with our commitment to quality, authenticity, and exceptional customer service.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&crop=center"
                alt="Silver jewelry craftsmanship"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Certification */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-6">
              Quality & Certification
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every piece of Silvorn jewelry meets the highest standards of quality and craftsmanship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg p-6 text-center shadow-md">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🥈</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">925 Pure Silver</h3>
              <p className="text-gray-600">
                All our jewelry is crafted from genuine 925 sterling silver, guaranteed for purity and quality.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Certified Quality</h3>
              <p className="text-gray-600">
                Each piece undergoes rigorous quality testing and comes with certification of authenticity.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Lifetime Warranty</h3>
              <p className="text-gray-600">
                We stand behind our craftsmanship with a lifetime warranty on all silver jewelry pieces.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Ethical Sourcing</h3>
              <p className="text-gray-600">
                We source our materials responsibly and work with certified suppliers committed to ethical practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-6">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">Q</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Quality First</h3>
              <p className="text-gray-600 leading-relaxed">
                Quality is at the heart of everything we do. From material selection to final polishing, we never compromise on excellence.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">C</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Customer Satisfaction</h3>
              <p className="text-gray-600 leading-relaxed">
                Your satisfaction is our priority. We strive to exceed expectations with every interaction and purchase.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">I</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                We continuously innovate our designs and processes to bring you the latest trends in silver jewelry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
            Experience the Silvorn Difference
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Join thousands of satisfied customers who trust Silvorn for their silver jewelry needs.
          </p>
          <a
            href="/products"
            className="inline-block bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 transform"
          >
            Shop Our Collection
          </a>
        </div>
      </section>
    </div>
  )
}

export default About
