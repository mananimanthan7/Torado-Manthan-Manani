import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
    const sections = [
        {
            title: "The type of personal information we collect",
            content: (
                <>
                    <p className="mb-4">
                        We collect certain personal information about visitors and users of our site.
                    </p>
                    <p>
                        The most common types of information we collect include things like user-names, member names, email addresses, other contact details, support queries, and item comments (if applicable).
                    </p>
                </>
            )
        },
        {
            title: "How we collect personal information",
            content: (
                <>
                    <p className="mb-4">
                        We collect personal information directly when you provide it to us, automatically as you navigate through the site.
                    </p>
                    <p>
                        We collect your personal information when you provide it to us when you complete membership registration and buy items or services on our site, subscribe to a newsletter, or email list, submit feedback, or send us a communication.
                    </p>
                </>
            )
        },
        {
            title: "How we use personal information",
            content: (
                <p>
                    This data is intended to identify you as our <span className="text-[#ff6d5a] font-bold">customer/subscriber</span> and deliver products/information and other marketing elements. Visitors aren't allowed to purchase any product subscribe to the newsletter or make a comment anonymously. So, this information is the only means we can identify you and allow you to make these actions on the site.
                </p>
            )
        },
        {
            title: "When we disclose your personal information",
            content: (
                <p>
                    We won't disclose your data to third parties in a way as to reveal any of your personal information like email, name, etc. (subject to laws and regulations). Only our <span className="italic">authorities</span> have access to your data and no third-party access to your data from us.
                </p>
            )
        },
        {
            title: "How we keep your personal information secure",
            content: (
                <p>
                    We store personal information on secure servers managed by us, and our service providers and files are kept in a secure location. Personal <span className="text-[#ff6d5a]">information</span> that we store is protected by security and access controls, including username and password authentication, two-factor authentication, and data encryption where appropriate.
                </p>
            )
        },
        {
            title: "How you can access your personal information",
            content: (
                <p>
                    You can access some of the personal information we collect by logging in to your account. You also have the right to request access to other personal information we hold about you and to request corrections of any errors in that data. Contact our support using the contact details to make an access or correction request.
                </p>
            )
        },
        {
            title: "Marketing Choices Regarding Your Personal Information",
            content: (
                <>
                    <p className="mb-4">
                        Where we have your consent to do so (e.g., if you have subscribed to one of our email lists or have indicated that you are interested in receiving offers or information from us), we send you marketing communications by email about products and services that we feel may be of interest to you. You can 'opt out' of such communications if you prefer not to receive them in the future by using the “unsubscribe” facility provided in the communication.
                    </p>
                    <p>
                        You also have choices about <Link to="#" className="text-[#ff6d5a] underline">cookies</Link>, as described below. By modifying your browser preferences, you can accept all cookies, be notified when a cookie is set, or reject all cookies. If you reject cookies, some parts of our site may not work properly in your case.
                    </p>
                </>
            )
        },
        {
            title: "Cookies (not the type you eat!) and web analytics",
            content: (
                <p>
                    We use cookies to identify and track visitors, their actions on the site, and their website access preferences. These cookies contain visitors' IP and time of visits. <span className="font-bold">Torado</span> visitors who do not wish to have cookies placed on their browsers should set their browsers to refuse cookies before using the <span className="font-bold">Torado</span> site.
                </p>
            )
        },
        {
            title: "How long we keep your personal information",
            content: (
                <p>
                    We retain your personal information for as long as necessary to provide the services to you and others and to comply with our legal obligations. If you no longer want us to use your personal information or to provide you with the <span className="font-bold">Torado</span> services, you can request that we erase your personal information and close your account.
                </p>
            )
        },
        {
            title: "When we need to update this policy",
            content: (
                <p>
                    We will need to change this policy from time to time to ensure it stays up to date with the latest legal requirements and any changes to our privacy management practices. When changing the policy, we will notify you about such changes; where required, a copy of the latest version of this policy will always be available on this page.
                </p>
            )
        },
        {
            title: "How you can contact us",
            content: (
                <>
                    <p className="mb-4">
                        If you have any questions about our privacy practices or how we have been managing your personal information, please get in touch with our support at <span className="text-[#ff6d5a]">hello@atar.com</span>.
                    </p>
                    <p>
                        Both personal information and personal data have the same meaning in the context of this Privacy Policy.
                    </p>
                </>
            )
        }
    ];

    return (
        <div className="bg-[#fff]">
            {/* Page Header / Hero Section */}
            <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-xl md:text-2xl font-extrabold text-[#111827] mb-4 md:mb-0"
                        >
                            Privacy Policy
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">PRIVACY POLICY</span>
                        </motion.nav>
                    </div>
                </div>

                {/* Decorative Shapes */}
                <motion.img
                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape1.png"
                    alt=""
                    className="absolute -top-80 left-0 w-32 md:w-194 pointer-events-none object-contain"
                    animate={{ x: [-20, 0, -20], y: [-20, 0, -20] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.img
                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape2.png"
                    alt=""
                    className="absolute -bottom-130 right-0 w-32 md:w-174 pointer-events-none"
                    animate={{ x: [20, 0, 20], y: [20, 0, 20] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className='relative'>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape5.png" alt="" className='absolute right-160 -top-25'/>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape6.png" alt="" className='absolute right-110'/>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape3.png" alt="" className='absolute right-50 -bottom-20'/>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="py-24 px-4 md:px-8 bg-white">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-16"
                    >
                        <p className="text-sm text-[#64748b] mb-4">Last updated on May 28, 2025.</p>
                        <p className="text-lg text-[#64748b] leading-relaxed font-medium">
                            Hi there, we're <span className="font-bold">Torado</span>, and welcome to our privacy policy which also applies to our customers.
                        </p>
                        <p className="text-lg text-[#64748b] leading-relaxed mt-4">
                            This policy sets out how we handle your personal information if you're a <span className="font-bold">Torado</span> user or visitor to our site.
                        </p>
                        <p className="text-lg text-[#64748b] leading-relaxed mt-4">
                            When we say 'we', 'us', or <span className="font-bold text-[#ff6d5a]">Torado</span>, it's because that's who we are and we own and run the site.
                        </p>
                        <p className="text-lg text-[#64748b] leading-relaxed mt-4">
                            If we say 'policy' we're talking about this privacy policy. If we say 'user terms' we're talking about the rules for using the site. The rules vary by product; each product makes them separately available and seeks consent to them separately to this policy.
                        </p>
                    </motion.div>

                    <div className="space-y-16">
                        {sections.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="group p-8 rounded-2xl border border-gray-100 hover:border-[#ff6d5a]/20 hover:shadow-xl hover:shadow-[#ff6d5a]/5 transition-all duration-300 bg-white"
                            >
                                <h2 className="text-2xl font-extrabold text-[#111827] mb-6 group-hover:text-[#ff6d5a] transition-colors">
                                    {section.title}
                                </h2>
                                <div className="text-[#64748b] leading-relaxed text-lg prose prose-orange max-w-none">
                                    {section.content}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
