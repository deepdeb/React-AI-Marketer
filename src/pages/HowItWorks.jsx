import { motion } from "framer-motion";
import { FaChartBar, FaRobot, FaUpload } from "react-icons/fa";
import Container from "../layouts/Container";
import Heading from "../components/Heading";

export default function HowItWorks() {
    const steps = [
        {
            icon: <FaUpload className="text-4xl mb-4 text-blue-500" />,
            title: "Upload Your Data",
            desc: "Connect your ad accounts or upload marketing data.",
        },
        {
            icon: <FaRobot className="text-4xl mb-4 text-purple-500" />,
            title: "AI Analyzes & Optimizes",
            desc: "Our AI identifies trends and adjusts campaigns in real-time.",
        },
        {
            icon: <FaChartBar className="text-4xl mb-4 text-green-500" />,
            title: "Track Results",
            desc: "Monitor performance dashboards and reports.",
        },
    ];

    return (
        <Container containerClassNames="bg-white">
            <Heading headingText="How It Works" headingClassnames="mb-12"/>
            <div className="grid md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="text-center"
                    >
                        <div className="bg-gray-100 h-32 w-32 rounded-full mx-auto grid grid-cols-1 place-items-center mb-6">
                            {step.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-gray-600">{step.desc}</p>
                    </motion.div>
                ))}
            </div>
        </Container>

    )
}