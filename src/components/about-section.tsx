"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Users, Zap, Heart } from "lucide-react";

const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "Simplify, Scale, and Innovate",
    },
    {
      icon: Users,
      title: "Vision",
      description: "Empowering businesses through technology",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Cutting-edge solutions for modern challenges",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Dedicated to your success",
    },
  ];

  const projectLogos = ["/logo.JPEG", "/famiCom.png", "/ivy.png", "/qcs.png"];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden">
              {/* Placeholder for company image */}
              <div className="w-full h-full bg-gradient-to-br from-givify-purple/20 to-givify-orange/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-48 bg-white rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl border-4 border-white">
                    <Image
                      src="/logo.JPEG"
                      alt="Givify Technologies Logo"
                      width={180}
                      height={180}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <p className="text-gray-600 text-xl font-bold">Givify Technologies</p>

                  {/* Animated project logos */}
                  <div className="mt-8 flex items-center justify-center gap-8">
                    {projectLogos.map((src, index) => (
                      <motion.div
                        key={src}
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.15, ease: "easeInOut" }}
                        className="w-16 h-16 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center overflow-hidden hover:scale-110 transition-transform duration-300"
                      >
                        <Image
                          src={src}
                          alt="Project logo"
                          width={48}
                          height={48}
                          className="object-contain"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-4 right-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <Target className="h-8 w-8 text-givify-purple" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute bottom-4 left-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <Zap className="h-8 w-8 text-givify-orange" />
              </motion.div>

              {/* Additional floating decorative elements */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-8 left-8 w-8 h-8 border-2 border-givify-purple/30 rounded-full"
              />
              
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-8 right-8 w-6 h-6 bg-givify-orange/20 rounded-full"
              />
              
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                className="absolute top-1/2 left-4 w-4 h-4 bg-givify-purple/20 rounded-full"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-orange-100 rounded-full px-4 py-2 mb-6">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">About Our Company</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                We Build <span className="bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">Digital Solutions</span> That Drive Real Results
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Founded by passionate developers who believe technology should solve real problems, Givify Technologies 
                has been transforming businesses across Ghana and beyond since 2019. We don&apos;t just build software – 
                we craft digital experiences that drive growth.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                From AI-powered donation platforms to social networking apps, our team has delivered 50+ successful 
                projects that have impacted thousands of users. We combine cutting-edge technology with deep 
                understanding of local business needs.
              </p>

              {/* Success Story */}
              <div className="bg-gradient-to-r from-purple-50 to-orange-50 rounded-2xl p-6 mb-8 border border-purple-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">G</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Our Success Story</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      &ldquo;Started as a small team of 2 developers, we&apos;ve grown to become a trusted partner for businesses 
                      looking to digitize their operations. Our flagship product Givify has processed over $100K in 
                      donations, helping countless causes across Africa.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-purple-50 to-orange-50 p-8 rounded-2xl border border-purple-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent mb-3">
                    Our Mission
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    &ldquo;To democratize technology and make advanced digital solutions accessible to businesses of all sizes. 
                    We believe every business deserves world-class software that drives real growth and impact.&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{value.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
