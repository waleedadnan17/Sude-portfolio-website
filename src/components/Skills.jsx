import { motion } from 'framer-motion';
import { Heart, Users, Smile, ShieldCheck, MessageCircle, Sun } from 'lucide-react';

const softSkills = [
    { name: 'Reliable', icon: ShieldCheck },
    { name: 'Empathetic', icon: Heart },
    { name: 'Patient', icon: Sun },
    { name: 'Friendly', icon: Smile },
    { name: 'Communication', icon: MessageCircle },
    { name: 'Team Player', icon: Users },
];

const languages = [
    { name: 'Turkish', level: 'Native', percentage: 100 },
    { name: 'Dutch', level: 'Advanced', percentage: 85 },
    { name: 'English', level: 'Advanced', percentage: 85 },
    { name: 'French', level: 'Intermediate', percentage: 60 },
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl font-bold text-white mb-4">Skills & Languages</h2>
                    <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Soft Skills Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="font-serif text-2xl text-white mb-8 border-b border-white/10 pb-4">Soft Skills</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {softSkills.map((skill, index) => {
                                const Icon = skill.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        className="glass-card p-4 rounded-xl flex items-center space-x-3 group"
                                    >
                                        <div className="p-2 bg-primary/20 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                            <Icon size={20} />
                                        </div>
                                        <span className="text-gray-200 font-medium">{skill.name}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Languages Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="font-serif text-2xl text-white mb-8 border-b border-white/10 pb-4">Languages</h3>
                        <div className="space-y-8">
                            {languages.map((lang, index) => (
                                <div key={index} className="space-y-3">
                                    <div className="flex justify-between items-end">
                                        <span className="text-gray-200 font-medium text-lg">{lang.name}</span>
                                        <span className="text-secondary text-sm px-3 py-1 bg-secondary/10 rounded-full border border-secondary/20 tracking-wider uppercase font-medium">
                                            {lang.level}
                                        </span>
                                    </div>
                                    <div className="h-3 w-full bg-background rounded-full overflow-hidden border border-white/10 shadow-inner">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${lang.percentage}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1.5, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-primary to-secondary relative"
                                        >
                                            <div className="absolute top-0 right-0 bottom-0 w-20 bg-white/30 blur-md translate-x-10 animate-[shimmer_2s_infinite]"></div>
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Adding a custom animation keyframe for the shimmer effect */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
        </section>
    );
};

export default Skills;
