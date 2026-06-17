function Hero() {
  return (
    <section className="text-center py-20 px-6 bg-red-50">
      <h2 className="text-5xl font-bold mb-6 text-red-700">
        Emergency Healthcare Network
      </h2>

      <p className="text-xl mb-10 max-w-3xl mx-auto text-gray-700">
        Connect blood donors, ambulances, hospitals,
        and emergency responders through one powerful platform.
      </p>

      <button className="bg-red-600 text-white px-8 py-4 rounded-lg text-xl hover:bg-red-700 transition">
        🚨 SOS Emergency
      </button>
    </section>
  );
}

export default Hero;