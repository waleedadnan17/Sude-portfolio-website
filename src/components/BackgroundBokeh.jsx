import { motion } from 'framer-motion';

const BackgroundBokeh = () => {
    const orbs = [
        { id: 1, size: 'w-72 h-72', color: 'bg-primary/20', initialX: '-10%', initialY: '-10%', delay: 0 },
        { id: 2, size: 'w-96 h-96', color: 'bg-secondary/10', initialX: '80%', initialY: '40%', delay: 2 },
        { id: 3, size: 'w-64 h-64', color: 'bg-primary/10', initialX: '20%', initialY: '80%', delay: 4 },
    ];

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {orbs.map((orb) => (
                <motion.div
                    key={orb.id}
                    className={`absolute rounded-full blur-[100px] ${orb.size} ${orb.color}`}
                    initial={{ x: orb.initialX, y: orb.initialY }}
                    animate={{
                        x: ['0%', '10%', '-10%', '0%'],
                        y: ['0%', '-10%', '10%', '0%'],
                    }}
                    transition={{
                        duration: 20 + orb.id * 5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: orb.delay,
                    }}
                />
            ))}
        </div>
    );
};

export default BackgroundBokeh;
