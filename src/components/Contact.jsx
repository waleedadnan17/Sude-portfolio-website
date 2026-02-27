import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Contact from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        window.location.href = `mailto:sude.derya.cifci@vub.be?subject=${subject}&body=${body}`;
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl font-bold text-white mb-4">Let's Connect</h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="flex items-start space-x-6 glass-card p-6 rounded-2xl group hover:-translate-y-1 transition-transform duration-300">
                            <div className="bg-primary/20 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-xl mb-1 mt-1">Email</h4>
                                <a href="mailto:sude.derya.cifci@vub.be" className="text-gray-300 hover:text-secondary transition-colors">
                                    sude.derya.cifci@vub.be
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-6 glass-card p-6 rounded-2xl group hover:-translate-y-1 transition-transform duration-300">
                            <div className="bg-primary/20 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-xl mb-1 mt-1">Phone</h4>
                                <a href="tel:+32484843927" className="text-gray-300 hover:text-secondary transition-colors">
                                    +32 484 843 927
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-6 glass-card p-6 rounded-2xl group hover:-translate-y-1 transition-transform duration-300">
                            <div className="bg-primary/20 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-xl mb-1 mt-1">Location</h4>
                                <p className="text-gray-300">
                                    Brussels, Belgium
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="glass-card p-8 rounded-3xl"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder-gray-500"
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder-gray-500"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder-gray-500 resize-none"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-primary/90 text-white px-6 py-4 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(155,89,182,0.3)] hover:shadow-[0_0_30px_rgba(155,89,182,0.5)] group"
                            >
                                <span>Send Message</span>
                                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
