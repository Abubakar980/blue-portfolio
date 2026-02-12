import React, { useRef, useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaLinkedin, FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';
    const userID = 'YOUR_PUBLIC_KEY';

    emailjs.sendForm(serviceID, templateID, formRef.current, userID)
      .then(() => {
        setStatus('Message sent — thank you!');
        formRef.current.reset();
      }, (error) => {
        console.error('EmailJS error:', error);
        setStatus('Failed to send. Please try again later.');
      });
  };

  return (
    <div id="contact" className="relative text-white overflow-hidden py-20 px-6 md:px-16">
      {/* Stars Background */}
      {/* <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[radial-gradient(white_1px,transparent_1px)] bg-[size:40px_40px] opacity-10 animate-pulse"></div>
      </div> */}

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-2">
            Get In <span className="text-blue-500">Touch</span>
          </h2>
          <p className="text-gray-400">Let’s work together on your next project</p>
        </div>

        {/* Contact Section */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Side */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
            <p className="text-gray-400 mb-6">
              I'm always interested in new opportunities, challenging projects, and meaningful collaborations. Whether you have a project in mind or just want to say hello, I'd love to hear from you.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-blue-400 text-xl" />
                <p>Rawalpindi, Punjab, Pakistan</p>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-blue-400 text-xl" />
                <div>
                  <p>+92 319 5751984 (WhatsApp)</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-blue-400 text-xl" />
                <p>abubakarmujahid980@gmail.com</p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-8">
              <h4 className="font-semibold mb-3">Follow Me</h4>
              <div className="flex gap-4 text-blue-400 text-xl">
                <a href="https://www.linkedin.com/in/muhammad-abubakar-46a2b6299/"><FaLinkedin /></a>
                <a href="https://github.com/Abubakar980"><FaGithub /></a>
                <a href="#"><FaFacebook /></a>
                <a href="#"><FaInstagram /></a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="mt-8 bg-[#0f1629] border border-blue-900 rounded-xl p-5">
              <h4 className="font-semibold mb-2">Quick Contact</h4>
              <p className="text-gray-400 mb-3 text-sm">
                Need immediate assistance? Reach out via WhatsApp for a faster response.
              </p>
              <a
                href="https://wa.me/923195751984"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white"
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          {/* <div className="bg-[#0f1629] rounded-2xl shadow-lg p-8 border border-blue-900">
            <form className="space-y-5" ref={formRef} onSubmit={handleSubmit} id="contact-form">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm">Your Name *</label>
                  <input
                    name="user_name"
                    type="text"
                    placeholder="John Doe"
                    required
                    className="w-full bg-[#141c2e] border border-gray-700 text-gray-300 rounded-md p-3 mt-1 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm">Your Email *</label>
                  <input
                    name="user_email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="w-full bg-[#141c2e] border border-gray-700 text-gray-300 rounded-md p-3 mt-1 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm">Subject</label>
                <input
                  name="subject"
                  type="text"
                  placeholder="Project Discussion"
                  className="w-full bg-[#141c2e] border border-gray-700 text-gray-300 rounded-md p-3 mt-1 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-sm">Your Message *</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project..."
                  required
                  className="w-full bg-[#141c2e] border border-gray-700 text-gray-300 rounded-md p-3 mt-1 focus:outline-none focus:border-blue-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white py-3 rounded-md font-semibold flex justify-center items-center gap-2"
              >
                <span>✉️</span> Send Message
              </button>

              {status && (
                <p className="text-center text-sm mt-2">{status}</p>
              )}
            </form>
          </div> */}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800 mt-20 pt-8 text-center text-gray-400">
        <p>
          © 2025 <span className="text-white font-semibold">Abubakar</span>. Made with ❤️ using React & Tailwind.
        </p>
        <div className="flex justify-center gap-5 mt-4 text-blue-400 text-xl">
          <a href="https://www.linkedin.com/in/muhammad-abubakar-46a2b6299/"><FaLinkedin /></a>
          <a href="https://github.com/Abubakar980"><FaGithub /></a>
          <a href="#"><FaFacebook /></a>
          <a href="#"><FaInstagram /></a>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
