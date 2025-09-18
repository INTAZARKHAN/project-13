const Home = () => {
  return (
    <section className="flex flex-col md:flex-row items-center gap-8">
      {/* Left Side Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-4">Welcome to our Website</h1>
        <p className="text-lg text-gray-700 mb-4">
        simple next.js website
        </p>
        <p className="text-md text-gray-600">
        Created by Khan
        </p>
      </div>

      {/* Right Side Image */}
      <div className="md:w-1/3">
        <img
          src="/khan.jpg"   // 👈 apni image ka naam change kar sakte ho
          alt="khan"
          className="rounded-lg shadow-lg w-full object-cover"
        />
      </div>
    </section>
  );
};

export default Home;
