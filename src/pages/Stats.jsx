import { motion } from "framer-motion";
import { FaChartLine, FaUsers, FaClock, FaPercentage } from "react-icons/fa";
import Container from "../layouts/Container";
import Heading from "../components/Heading";
import SubPara from "../components/SubPara";

export default function Stats() {
    const stats = [
        {
            icon: <FaChartLine className="text-3xl mb-4 text-blue-500" />,
            value: "3.2x",
            label: "Average ROI Increase",
        },
        {
            icon: <FaUsers className="text-3xl mb-4 text-purple-500" />,
            value: "2,000+",
            label: "Happy Marketers",
        },
        {
            icon: <FaClock className="text-3xl mb-4 text-green-500" />,
            value: "15 hrs",
            label: "Saved Per Week",
        },
        {
            icon: <FaPercentage className="text-3xl mb-4 text-pink-500" />,
            value: "89%",
            label: "Faster Content Creation",
        },
    ];

    return (
        <Container containerClassNames="bg-gray-50">
            <Heading headingText="Proven Results" headingClassnames="mb-4" />
            <SubPara subParaText="Real numbers from real customers. See what AI-powered marketing can do for you." subParaClasses="mb-12" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-center bg-white p-6 rounded-xl shadow-sm"
                    >
                        {stat.icon}
                        <p className="text-4xl font-bold mb-2">{stat.value}</p>
                        <p className="text-gray-600">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </Container>
    );
}