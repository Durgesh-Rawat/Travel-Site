"use client";
import { motion } from "framer-motion";
import {useState, useEffect} from "react";

export default function Home() {
      const[users,setUsers] = useState([]);
      const [name,setName] = useState("");
      const [email,setEmail] = useState("");
      const [message,setMessage] = useState("");

    async function handleSubmit(e){
         e.preventDefault();
          const newUser = {name,email,message};
          
   try {
      const res = await fetch("https://travel-site-backend-y4ku.onrender.com/travel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser), 
      });

      if (res.ok) {
        const savedUser = await res.json();
        setUsers([...users, savedUser]);
        setName("");
        setEmail("");
        setMessage("");
        alert("Message sent ✅");
      } else {
        alert("Failed to send ❌");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong!");
    }
}



  return (
     (
       <main className="bg-gradient-to-b from-blue-50 to-white text-gray-900 font-sans">

        
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-600">TravelX</h1>
          <ul className="flex gap-6 font-medium">
            <li><a href="#home" className="hover:text-blue-500 transition">Home</a></li>
            <li><a href="#destinations" className="hover:text-blue-500 transition">Destinations</a></li>
            <li><a href="#testimonials" className="hover:text-blue-500 transition">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-blue-500 transition">Contact</a></li>
          </ul>
        </div>
      </nav>

     
      <section id="home" className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div 
          className="relative z-10 text-white max-w-2xl px-4"
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl font-bold mb-6 leading-tight">Discover Your Next Adventure</h1>
          <p className="text-lg mb-8">Explore breathtaking destinations, curated experiences, and seamless bookings with TravelX.</p>
          <motion.button 
            whileHover={{ scale: 1.1 }} 
            whileTap={{ scale: 0.9 }} 
            className="px-8 py-3 bg-yellow-500 text-black rounded-full font-semibold shadow hover:bg-yellow-400 transition"
          >
            Start Exploring
          </motion.button>
        </motion.div>
      </section>

     
      <section id="destinations" className="py-20 px-6 max-w-6xl mx-auto">
        <motion.h2 
          className="text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Popular Destinations
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { name: "Paris, France", desc: "Romantic city of lights and culture.", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
            { name: "Bali, Indonesia", desc: "Island of gods, beaches & temples.", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
            { name: "New York, USA", desc: "The city that never sleeps.", img: "https://images.unsplash.com/photo-1549924231-f129b911e442" },
          ].map((dest, i) => (
            <motion.div 
              key={i} 
              className="rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition"
              whileHover={{ scale: 1.05 }}
            >
              <img src={dest.img} alt={dest.name} className="w-full h-64 object-cover" />
              <div className="p-5">
                <h3 className="text-2xl font-semibold mb-2">{dest.name}</h3>
                <p className="text-gray-600">{dest.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

     
      <section id="testimonials" className="bg-gradient-to-r from-blue-50 to-yellow-50 py-20 px-6">
        <motion.h2 
          className="text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What Our Travelers Say
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { name: "Aarav", review: "The Paris trip was unforgettable! Smooth booking and great experience." },
            { name: "Sophia", review: "Loved every moment in Bali, thanks to TravelX’s amazing packages!" },
            { name: "Raj", review: "New York city tour was well organized. Highly recommend TravelX." },
          ].map((t, i) => (
            <motion.div 
              key={i} 
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <p className="italic mb-4">“{t.review}”</p>
              <h4 className="font-semibold text-blue-600">{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      
      <section
        id="contact"
        className="py-20 px-6 max-w-4xl mx-auto text-center"
      >
        <motion.h2
          className="text-4xl font-bold mb-8"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Get in Touch
        </motion.h2>
        <p className="text-lg mb-6 text-gray-600">
          Plan your journey with us. Drop a message and we’ll get back to you
          soon!
        </p>

        
        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            type="text"
            value={name}
            placeholder="Your Name"
            onChange={(e) => setName(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="email"
            value={email}
            placeholder="Your Email"
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <textarea
            placeholder="Your Message"
            value={message}
            rows="4"
            onChange={(e) => setMessage(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          ></textarea>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-500 transition"
            type="submit" // ✅ important
          >
            Send Message
          </motion.button>
        </form>
      </section>

          
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© 2025 TravelX. All rights reserved.</p>
      </footer>
    </main>
     )
  );
}
