import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-background/90 border-t border-white/10 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0 text-center md:text-left">
                    <h3 className="font-serif text-2xl font-bold text-white mb-1">Sude Derya Cifci</h3>
                    <p className="text-gray-400 text-sm">Combining care experience with psychological insight.</p>
                </div>

                <div className="flex space-x-6 text-primary">
                    <a href="mailto:sude.derya.cifci@vub.be" className="hover:text-secondary transition-colors" aria-label="Email">
                        <Mail size={20} />
                    </a>
                    <a href="tel:+32484843927" className="hover:text-secondary transition-colors" aria-label="Phone">
                        <Phone size={20} />
                    </a>
                    <div className="flex items-center text-gray-400 space-x-2">
                        <MapPin size={18} className="text-primary" />
                        <span className="text-sm">Brussels, Belgium</span>
                    </div>
                </div>
            </div>
            <div className="mt-8 text-center text-gray-500 text-xs">
                &copy; {new Date().getFullYear()} Sude Derya Cifci. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
