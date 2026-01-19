import { motion } from "framer-motion";
import { FaFacebook, FaGoogle, FaInstagram, FaLinkedin, FaTiktok, FaTwitter } from "react-icons/fa";
import Container from "../layouts/Container";
import Heading from "../components/Heading";
import SubPara from "../components/SubPara";

export default function Integrations() {
    const platforms = [
        { icon: <FaFacebook className="text-4xl text-blue-600" />, name: "Facebook Ads" },
        { icon: <FaGoogle className="text-4xl text-red-500" />, name: "Google Ads" },
        { icon: <FaInstagram className="text-4xl text-pink-600" />, name: "Instagram" },
        { icon: <FaLinkedin className="text-4xl text-blue-700" />, name: "LinkedIn" },
        { icon: <FaTiktok className="text-4xl text-black" />, name: "TikTok" },
        { icon: <FaTwitter className="text-4xl text-blue-400" />, name: "Twitter" },
    ];

    return (
        <Container containerClassNames="bg-white">
            <Heading headingText="Seamless Integrations" headingClassnames="mb-4" />
            <SubPara subParaText="Connect with all your favorite marketing platforms in just a few clicks." subParaClasses="mb-12" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {platforms.map((platform, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ y: -5 }}
                        className="flex flex-col items-center p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all"
                    >
                        {platform.icon}
                        <p className="mt-4 font-semibold">{platform.name}</p>
                    </motion.div>
                ))}
            </div>
            <SubPara subParaText="And many more..." subParaClasses="mt-12" />
        </Container>
    );
}