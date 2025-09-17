import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <section className="h-[90vh] flex items-center bg-cover bg-center relative"
      style={{ 
        backgroundImage: `url('https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?q=80&w=1170&auto=format&fit=crop')`
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 px-8 md:px-20 text-white max-w-xl">
        <h1 className="text-5xl font-bold mb-4">
          Order the Finest <br /> 
          <span className="text-pink-400">Takeaway Food</span> to your Door
        </h1>
        <p className="mb-6 text-lg">
          You can even order to the park or outdoor event with our location technology.
        </p>
        <button
          onClick={() => navigate("/restaurants")}
          className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
        >
          ORDER NOW
        </button>
      </div>
    </section>
  );
}

export default Home;
