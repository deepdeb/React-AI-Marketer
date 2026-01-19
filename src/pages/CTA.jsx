import { motion } from "framer-motion";
import Container from "../layouts/Container";

export default function CTA() {
    return (
        <Container containerClassNames="bg-linear-to-r from-blue-600 to-purple-700 text-white" firstDivClassNames="text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold mb-6"
                >
                    Ready to Transform Your Marketing?
                </motion.h2>
                <p className="text-xl mb-8">
                    Join 1,000+ marketers boosting ROI with AI. Start your free trial today!
                </p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg"
                >
                    Get Started Now
                </motion.button>
        </Container>
    )
}