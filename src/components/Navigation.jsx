import { motion, useScroll, useSpring } from 'framer-motion';
import { Link } from 'react-scroll';

const Navigation = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const navItems = ['About', 'Experience', 'Education', 'Skills', 'Contact'];

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
                style={{ scaleX }}
            />
            <nav className="fixed top-0 w-full glass-nav z-40 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link to="hero" smooth={true} duration={500} className="cursor-pointer">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                                <span className="font-serif text-xl font-bold text-primary-200">SDC</span>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item}
                                    to={item.toLowerCase()}
                                    smooth={true}
                                    duration={500}
                                    offset={-80}
                                    className="text-gray-300 hover:text-white cursor-pointer transition-colors relative group"
                                >
                                    {item}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            ))}
                            <div className="ml-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-sm text-primary font-medium">
                                Open to Opportunities
                            </div>
                        </div>

                        {/* Mobile menu button could go here if needed, keeping it simple for now */}
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navigation;
