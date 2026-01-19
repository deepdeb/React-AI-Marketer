import { FaRobot, FaChartLine, FaMagic } from "react-icons/fa";
import Container from "../layouts/Container";
import Heading from "../components/Heading";

export default function Features() {
    const features = [
        {
            icon: <FaRobot className="text-4xl mb-4 text-blue-500" />,
            title: "AI-Powered Ads",
            desc: "Automatically optimize ad campaigns in real-time.",
        },
        {
            icon: <FaChartLine className="text-4xl mb-4 text-purple-500" />,
            title: "Analytics Dashboard",
            desc: "Track performance with beautiful, actionable insights.",
        },
        {
            icon: <FaMagic className="text-4xl mb-4 text-pink-500" />,
            title: "Content Generator",
            desc: "Create high-converting copy in seconds.",
        },
    ];
    return (
        <Container containerClassNames="bg-gray-50">
            <Heading headingText="Powerful Features" headingClassnames="mb-12"/>
            <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center">
                        {feature.icon}
                        <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                        <p className="text-gray-600">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </Container>

    );
}