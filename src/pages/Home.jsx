import ServiceCard from "../components/ServiceCard";

import webImg from "../assets/webImg.jpg";
import devopsImg from "../assets/devopsImg.jpg";
import dbImg from "../assets/dbImg.jpg";

const Home = () => {
  return (
    <div>

      {/* Hero Section */}
<section className="relative overflow-hidden bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 text-white py-24">

  {/* Decorative Blur Glow */}
  <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"></div>
  <div className="absolute top-40 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>

  {/* Content */}
  <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

    <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
      Building Powerful <span className="text-blue-400">Web</span>,  
      <span className="text-purple-400"> DevOps</span> &  
      <span className="text-indigo-400"> Database</span> Solutions
    </h1>

    <p className="text-gray-300 max-w-2xl mx-auto mb-8">
      We help startups and businesses create scalable applications, automate deployments
      and manage secure database infrastructures.
    </p>

    <div className="flex justify-center gap-4 flex-wrap">

      <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition shadow-lg">
        Get Free Consultation
      </button>

      <button className="border border-gray-400 hover:border-white px-6 py-3 rounded-lg transition">
        View Services
      </button>

    </div>

  </div>

</section>

      {/* Services Section */}
<section className="relative py-24 px-6 bg-gray-800">

  {/* Content */}
  <div className="relative z-10 max-w-6xl mx-auto">

    <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
      Our Services
    </h2>

    <div className="grid gap-10 md:grid-cols-3">

      <ServiceCard 
        image={webImg}
        title="Web Development"
        desc="Modern, responsive and high-performance websites and web applications."
      />

      <ServiceCard 
        image={devopsImg}
        title="DevOps Solutions"
        desc="CI/CD pipelines, Docker, Kubernetes and automated cloud deployments."
      />

      <ServiceCard 
        image={dbImg}
        title="Database Services"
        desc="Secure, scalable database design, optimization and maintenance."
      />

    </div>

  </div>

</section>
    </div>
  );
};

export default Home;
