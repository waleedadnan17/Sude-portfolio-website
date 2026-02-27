import { motion } from 'framer-motion';

const About = () => {
    const skills = ['Reliable', 'Empathetic', 'Patient', 'Friendly', 'Communication Skills', 'Team Player'];

    const languages = [
        { name: 'Turkish', level: 'Native', percentage: 100 },
        { name: 'Dutch', level: 'Advanced', percentage: 85 },
        { name: 'English', level: 'Advanced', percentage: 85 },
        { name: 'French', level: 'Intermediate', percentage: 60 },
    ];

    return (
        <section id="about" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl font-bold text-white mb-4">About Me</h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="glass-card p-8 rounded-2xl relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>

                        <p className="text-gray-300 leading-relaxed text-lg mb-6 relative z-10">
                            I am a Psychology and Educational Sciences student at Vrije Universiteit Brussel (VUB), specializing in Clinical Psychology, with a background in child care.
                        </p>
                        <p className="text-gray-300 leading-relaxed text-lg mb-8 relative z-10">
                            I am motivated to develop my academic knowledge and hands-on experience in clinical psychology. With a strong passion for supporting mental wellbeing, I aim to combine my care experience with psychological insights to contribute meaningfully to the lives of others.
                        </p>

                        <div className="flex flex-wrap gap-3 relative z-10">
                            {skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 rounded-full text-sm font-medium bg-secondary/10 text-secondary border border-secondary/20 shadow-sm"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <h3 className="font-serif text-2xl text-white mb-6">Language Proficiency</h3>
                        {languages.map((lang, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-200 font-medium">{lang.name}</span>
                                    <span className="text-primary-200">{lang.level}</span>
                                </div>
                                <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${lang.percentage}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
                                    >
                                        <div className="absolute top-0 right-0 bottom-0 w-20 bg-white/20 blur-md translate-x-10 animate-pulse"></div>
                                    </motion.div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
