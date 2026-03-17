import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsCondition = () => {
    const sections = [
        {
            title: "Refunds",
            content: (
                <>
                    <p className="mb-4">
                        We offer a <span className="text-[#ff6d5a] font-bold">15-day money-back guarantee</span> on most of our products. However, some conditions apply depending on the nature of the issue or the product purchased:
                    </p>
                    <ul className="list-decimal pl-6 space-y-2 marker:text-[#ff6d5a] marker:font-bold">
                        <li>Item purchased by mistake and have not downloaded it yet.</li>
                        <li>Inconsistencies within the first 15 business days.</li>
                        <li>Item does not work as described on the product page.</li>
                        <li>Not having an expertise for the setup or configuration is not grounds for a refund.</li>
                        <li>Lack of features that are not listed on the product sales page.</li>
                    </ul>
                </>
            )
        },
        {
            title: "Product Delivery",
            content: (
                <>
                    <p className="mb-4">
                        All products can be downloaded after payment is received and verified. To process our payments, we use Stripe and PayPal, which ensure your data and transactions are secure. We do not store any credit card information on our servers.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start">
                            <span className="w-2 h-2 rounded-full bg-[#ff6d5a] mt-2.5 mr-4 shrink-0"></span>
                            <p>Credit and Debit Card Payment: If you use Credit Cards, they will be processed through Stripe for the safest payment.</p>
                        </li>
                        <li className="flex items-start">
                            <span className="w-2 h-2 rounded-full bg-[#ff6d5a] mt-2.5 mr-4 shrink-0"></span>
                            <p>Stripe Payment: It is completely online without having to leave our site to securely use your credit and debit cards. No data is stored on our site.</p>
                        </li>
                        <li className="flex items-start">
                            <span className="w-2 h-2 rounded-full bg-[#ff6d5a] mt-2.5 mr-4 shrink-0"></span>
                            <p>PayPal: Completely online without having to leave our site. You will be redirection to the PayPal site after the order is completed to login for a PayPal payment.</p>
                        </li>
                    </ul>
                    <p className="mt-6 italic border-l-4 border-[#ff6d5a] pl-4 bg-gray-50 py-2">
                        Note: Payment fraud is a serious matter. We have security measures in place to identify fraudulent transactions. Your account will be banned and your IP address reported to the relevant authorities if fraud is detected.
                    </p>
                </>
            )
        },
        {
            title: "Product Updates",
            content: (
                <p>
                    Each and every single one of our items are based on WordPress, Theme Forest, or others that we provide for your convenience. We regularly update our products to ensure compatibility and feature improvements.
                </p>
            )
        },
        {
            title: "Modifications",
            content: (
                <p>
                    You are allowed to make any necessary modification(s) to our products to fit your specific needs. But however, we won't be responsible for any issues that may occur after modification of the product.
                </p>
            )
        },
        {
            title: "Unauthorized Usage",
            content: (
                <>
                    <p className="mb-4">
                        You may not place any of our products, modified or unmodified, on a diskette, CD, website or any other medium and offer them for redistribution or resale of any kind without prior written consent from <span className="text-[#ff6d5a] font-bold">Torado</span>.
                    </p>
                    <p>
                        We reserve the right to revoke your account immediately if found in any unauthorized usage.
                    </p>
                </>
            )
        },
        {
            title: "Licensing and Usage",
            content: (
                <p>
                    Our items are released under the GNU General Public License (GPL) version 2.0.
                </p>
            )
        },
        {
            title: "Help/Support",
            content: (
                <>
                    <p className="mb-4">
                        We provide help and support for all products via our support ticket system. We generally respond to support tickets within 24-48 business hours. Please do not post support questions on our social media channels or blog comments.
                    </p>
                    <p>
                        We provide support for our items via our support system at: <Link to="#" className="text-[#ff6d5a] font-bold underline hover:no-underline transition-all">support center</Link>.
                    </p>
                </>
            )
        },
        {
            title: "Proprietary",
            content: (
                <p>
                    You may not claim intellectual or exclusive ownership to any of our products, modified or unmodified. All products are property of <span className="text-[#ff6d5a] font-bold">Torado</span>. Our products are provided "as is" without warranty of any kind, either expressed or implied. In no event shall our legal entity be liable for any damages including, but not limited to, direct, indirect, special, incidental or consequential damages or other losses arising out of the use of our products.
                </p>
            )
        },
        {
            title: "Anti-Abuse",
            content: (
                <p>
                    We reserve the right to cancel your membership for any reason, without refund. We do not tolerate payment fraud. If you will receive a refund via our refund policy, your access to our products will be disabled. If you have any questions or have not found any mention of our refund policy in your account dashboard, please contact us first.
                </p>
            )
        },
        {
            title: "Price Changes",
            content: (
                <p>
                    <span className="text-[#ff6d5a] font-bold">Torado</span> reserves the right at any time and from time to time to change or discontinue, temporarily or permanently, any product with or without notice.
                </p>
            )
        },
        {
            title: "Warranty",
            content: (
                <>
                    <p className="mb-4">
                        Torado products are provided "as is" without warranty of any kind, either expressed or implied. Each of the <span className="text-[#ff6d5a] font-bold">Torado</span> products are guaranteed to function correctly upon proper installation. We do not guarantee that they will function with all third-party plugins, components, or web browsers. We are not responsible for any browser compatibility errors that may occur after the product has been installed.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start">
                            <span className="w-2 h-2 rounded-full bg-[#ff6d5a] mt-2.5 mr-4 shrink-0"></span>
                            <p>Members have access to the community. Torado does not commit to moderating the community, but we reserve the right to respond and remove any questions.</p>
                        </li>
                    </ul>
                </>
            )
        },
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
                            Terms & Conditions
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">TERMS & CONDITIONS</span>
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
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="mb-16"
                    >
                        <p className="text-xl text-[#64748b] leading-relaxed font-medium italic">
                            Before using our services, please carefully read the following terms and conditions. Your use of our services constitutes your acceptance of these terms. By using <span className="text-[#ff6d5a] font-bold">Torado</span> and other items, you are being fully agreed to the following terms and conditions.
                        </p>
                    </motion.div>

                    <div className="space-y-8">
                        {sections.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group p-8 rounded-2xl border border-gray-100 hover:border-[#ff6d5a]/20 hover:shadow-xl hover:shadow-[#ff6d5a]/5 transition-all duration-300 bg-white"
                            >
                                <h2 className="text-2xl font-extrabold text-[#111827] mb-6 group-hover:text-[#ff6d5a] transition-colors flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-[#ff6d5a]/10 text-[#ff6d5a] flex items-center justify-center text-sm font-bold">
                                        {index + 1}
                                    </span>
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

export default TermsCondition;
