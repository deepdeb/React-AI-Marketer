import { motion } from 'framer-motion'
import Container from '../layouts/Container'

export default function Hero() {
    return (
        <Container containerClassNames="bg-linear-to-r from-blue-500 to-purple-600 text-white" firstDivClassNames="text-center">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className='text-5xl font-bold mb-6'
            >
                Supercharge your marketing with AI
            </motion.h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
                Automate ads, generate content, and boost ROI—all in one platform.
            </p>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className='bg-white text-blue-600 px-8 py-3 rounded-full font-bold text-lg'
            >
                Start free trial
            </motion.button>
        </Container>
    )
}