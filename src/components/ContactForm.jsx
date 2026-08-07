function ContactForm({ formData, handleChange, handleSubmit }) {
  return (
    <div className="bg-slate-800 p-8 rounded-2xl shadow-xl">
      <form onSubmit={handleSubmit}>

        <div className="mb-6">
          <label 
           htmlFor="name"
           className="block mb-2 font-medium">
            Name
          </label>

          <input
            required
            id="name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label
           htmlFor="email"
           className="block mb-2 font-medium">
            Email
          </label>

          <input
            required
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label
           htmlFor="message"
           className="block mb-2 font-medium">
            Message
          </label>

          <textarea
            id="message"
            name="message"
            placeholder="Enter your message..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 py-3 rounded-lg font-semibold"
        >
          Send Message
        </button>

      </form>
    </div>
  );
}

export default ContactForm;