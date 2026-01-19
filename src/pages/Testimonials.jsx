import { motion } from "framer-motion";
import profileImg1 from '../assets/profileImg1.webp'
import profileImg2 from '../assets/profileImg2.jpg'
import Heading from "../components/Heading";
import Container from "../layouts/Container";

export default function Testimonials() {
    const testimonials = [
        {
            quote: "This tool doubled our ad conversion rates!",
            name: "John Cooper",
            image: profileImg1,
            role: "CMO at TechCorp",
        },
        {
            quote: "The AI content generator saved us 20+ hours/week.",
            name: "Leah Henderson",
            image: profileImg2,
            role: "Founder at StartupX",
        },
    ];

    return (
        <Container containerClassNames="bg-gray-50">
            <Heading headingText="What Our Customers Say" headingClassnames="mb-12" />
            <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="bg-white p-8 rounded-xl shadow-md"
                    >
                        <p className="text-lg italic mb-6">"{testimonial.quote}"</p>
                        <div className="flex gap-4 items-center">
                            <img src={testimonial.image} className="w-15 h-15 rounded-full" alt="" />
                            <div>
                                <p className="font-bold">{testimonial.name}</p>
                                <p className="text-gray-600">{testimonial.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Container>

    );
}