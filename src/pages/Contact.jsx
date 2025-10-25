// import { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";

// function Contact() {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/feedback`, form);
//       toast.success("Feedback sent successfully!");
//       setForm({ name: "", email: "", message: "" });
//     } catch (err) {
//       toast.error("Failed to send feedback");
//     }
//   };

//   return (
//     <div className="px-10 min-h-screen bg-gradient-to-r from-white via-orange-300 to-white dark:from-gray-700 dark:via-gray-900 dark:to-gray-700 dark:text-white">
//       <Toaster position="top-right" />
//       <h1 className="text-3xl font-bold text-center text-orange-600">
//         Feedback & Contact Us
//       </h1>
//       <p className="text-center text-gray-700 mb-10 text-sm">Please submit your user experience and your valuable feedback!</p>
//       <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
//         <input
//           name="name"
//           value={form.name}
//           onChange={handleChange}
//           required
//           placeholder="Your name"
//           className="w-full p-2 border rounded dark:bg-gray-600"
//         />
//         <input
//           name="email"
//           value={form.email}
//           onChange={handleChange}
//           required
//           type="email"
//           placeholder="you@example.com"
//           className="w-full p-2 border rounded dark:bg-gray-600"
//         />
//         <textarea
//           name="message"
//           value={form.message}
//           onChange={handleChange}
//           required
//           placeholder="Your message..."
//           className="w-full p-2 border rounded h-32 dark:bg-gray-600"
//         />
//         <button
//           type="submit"
//           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//         >
//           Send Message
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Contact;












import { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/feedback`, form);
      toast.success("Feedback sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error("Failed to send feedback");
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen flex items-center justify-center px-6 py-12 bg-gradient-to-br from-orange-200 via-white to-orange-300 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 transition-all duration-500">
      <Toaster position="top-right" />

    
      <div className="relative z-10 w-full max-w-lg bg-white/60 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
        <h1 className="text-3xl font-bold text-center text-orange-600 dark:text-orange-400 mb-3">
          Contact & Feedback
        </h1>
        <p className="text-center text-gray-700 dark:text-gray-300 mb-8 text-sm">
          We’d love to hear from you! Share your experience or suggestions
          below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your Name"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-orange-400 outline-none transition-all"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            type="email"
            placeholder="you@example.com"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-orange-400 outline-none transition-all"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            placeholder="Your Message..."
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-xl h-32 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-orange-400 outline-none transition-all"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] hover:shadow-lg transition-all duration-300"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;

/* Add these animations to your CSS (e.g., index.css or App.css)

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
.animate-float {
  animation: float 4s ease-in-out infinite;
}

@keyframes pulse-slow {
  0%, 100% { opacity: 0.25; transform: scale(1); }
  50% { opacity: 0.35; transform: scale(1.05); }
}
.animate-pulse-slow {
  animation: pulse-slow 6s ease-in-out infinite;
}

.animate-pulse-slower {
  animation: pulse-slow 10s ease-in-out infinite;
}
*/
