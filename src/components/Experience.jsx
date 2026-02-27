import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
    {
        role: 'Observation Internship',
        organization: 'Centra Geestelijke Gezondheidszorg (CGG)',
        description: 'Observed five clinical activities, gaining insight into the operations of a clinical practice and client interactions.',
    },
    {
        role: 'Social Internship',
        organization: 'UNESCO Hogeschool',
        description: 'Guided children of various ages with homework, conducted individual conversations, observed activities, supported administrative tasks, and reflected on children\'s behavior and development.',
    },
    {
        role: 'Childcare Worker',
        organization: 'Kinderdagverblijf De Speelboom',
        description: 'Supported daily care and guidance of children, organized activities, observed their development, and provided a safe and stimulating environment.',
    },
    {
        role: 'Childcare Worker',
        organization: 'Erasmus Nederland',
        description: 'Created an atmosphere that was stimulating, encouraging, supportive, respectful, and fun.',
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl font-bold text-white mb-4">Experience</h2>
                    <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-1 bg-white/10 rounded-full transform md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Timeline Icon */}
                                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-primary border-4 border-background z-10 shadow-lg shadow-primary/40">
                                    <Briefcase size={18} className="text-white" />
                                </div>

                                {/* Content Card */}
                                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} w-full`}>
                                    <div className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-300">
                                        <h3 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{exp.role}</h3>
                                        <div className="text-secondary text-sm font-medium mb-4 uppercase tracking-wider">{exp.organization}</div>
                                        <p className="text-gray-300 font-light leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
