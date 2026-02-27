import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-scroll';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-12 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="flex flex-col items-center text-center space-y-8">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4"
                    >
                        <h2 className="text-secondary font-medium tracking-wider uppercase text-sm mb-4">Hello, Welcome</h2>
                        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white tracking-tight drop-shadow-lg">
                            Sude Derya Cifci
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-2xl md:text-4xl font-light text-primary-200 h-16"
                    >
                        A passionate{' '}
                        <span className="font-medium text-secondary border-b-2 border-secondary/30 pb-1">
                            <Typewriter
                                words={['Psychology Student', 'Clinical Psychology Specialist', 'Child Care Expert', 'Mental Health Advocate']}
                                loop={true}
                                cursor
                                cursorStyle='|'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={2000}
                            />
                        </span>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="max-w-2xl text-lg text-gray-300 leading-relaxed font-light"
                    >
                        Combining care experience with psychological insight to make a meaningful difference in people's lives. Let's create an impact together.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                        className="flex flex-col sm:flex-row gap-4 pt-8"
                    >
                        <Link
                            to="experience"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="cursor-pointer group flex items-center justify-center px-8 py-3.5 bg-primary text-white rounded-full hover:bg-primary/90 transition-all font-medium border border-primary/50 gap-2 shadow-[0_0_20px_rgba(155,89,182,0.3)] hover:shadow-[0_0_30px_rgba(155,89,182,0.5)]"
                        >
                            View My Work
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <a
                            href="/cv.pdf"
                            target="_blank"
                            className="group flex items-center justify-center px-8 py-3.5 glass-card rounded-full hover:bg-white/10 transition-all font-medium text-white gap-2"
                        >
                            <Download size={18} className="text-secondary" />
                            Download CV
                        </a>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
