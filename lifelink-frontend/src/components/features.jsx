function Features() {
  return (
    <section className="grid md:grid-cols-3 gap-8 px-10 py-20">

      <div className="shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition">
        <h3 className="text-2xl font-bold mb-4">
          🩸 Blood Donors
        </h3>

        <p className="text-gray-600">
          Find nearby blood donors quickly during emergencies.
        </p>
      </div>

      <div className="shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition">
        <h3 className="text-2xl font-bold mb-4">
          🚑 Ambulance Support
        </h3>

        <p className="text-gray-600">
          Request emergency ambulance services instantly.
        </p>
      </div>

      <div className="shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition">
        <h3 className="text-2xl font-bold mb-4">
          🏥 Hospitals
        </h3>

        <p className="text-gray-600">
          Locate nearby hospitals and healthcare facilities.
        </p>
      </div>

    </section>
  );
}

export default Features;