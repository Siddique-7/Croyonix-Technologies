const ServiceCard = ({ image, title, desc }) => {
  return (
  <div className="bg-white/5 backdrop-blur-md border border-white/10 text-white p-6 rounded-2xl shadow-lg hover:shadow-blue-500/20 hover:-translate-y-1 transition-all duration-300">

      {/* Image */}
      <div className="flex justify-center">
        <img 
          src={image} 
          alt={title}
          className="w-80 h-60 object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-center mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-center text-sm">
        {desc}
      </p>

    </div>
  );
};

export default ServiceCard;
