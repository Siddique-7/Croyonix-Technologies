const Contact = () => {
  return (
    <div className="p-10">

      <h2 className="text-3xl font-bold mb-6">
        Contact Us
      </h2>

      <form className="max-w-md space-y-4">

        <input 
          type="text" 
          placeholder="Name"
          className="w-full border p-2"
        />

        <input 
          type="email" 
          placeholder="Email"
          className="w-full border p-2"
        />

        <textarea 
          placeholder="Message"
          className="w-full border p-2"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Send Message
        </button>

      </form>

    </div>
  );
};

export default Contact;
