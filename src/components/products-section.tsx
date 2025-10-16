"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Users, 
  Smile, 
  Clock, 
  MessageCircle,
  ExternalLink,
  Smartphone,
  Globe
} from "lucide-react";

const ProductsSection = () => {
  const products = [
    {
      name: "Givify",
      tagline: "Donation platform connecting givers and causes",
      description: "A comprehensive donation platform that bridges the gap between generous donors and meaningful causes, making giving accessible and transparent.",
      icon: Heart,
      logo: "/logo.JPEG",
      color: "from-red-500 to-pink-500",
      features: ["Secure Donations", "Cause Discovery", "Impact Tracking", "Transparent Reporting"],
      status: "Live",
      type: "Web & Mobile"
    },
    {
      name: "FamiCom",
      tagline: "Budget & crowdfunding tracker",
      description: "An intelligent financial management tool that helps families and organizations track budgets, manage crowdfunding campaigns, and achieve financial goals.",
      icon: Users,
      logo: "/famiCom.png",
      color: "from-blue-500 to-cyan-500",
      features: ["Budget Planning", "Crowdfunding", "Expense Tracking", "Financial Analytics"],
      status: "Live",
      type: "Web & Mobile"
    },
    {
      name: "Ivy",
      tagline: "Social companion and fun app",
      description: "A vibrant social platform designed to connect people through shared interests, activities, and meaningful conversations in a fun, engaging environment.",
      icon: Smile,
      logo: "/ivy.png",
      color: "from-green-500 to-emerald-500",
      features: ["Social Networking", "Activity Sharing", "Community Building", "Entertainment"],
      status: "Live",
      type: "Mobile"
    },
    {
      name: "Time Fence",
      tagline: "Clock-in and attendance manager",
      description: "A comprehensive corporate time management solution that streamlines attendance tracking, work hours monitoring, and employee productivity analytics.",
      icon: Clock,
      logo: "/logo.JPEG", // Using main logo as fallback
      color: "from-purple-500 to-indigo-500",
      features: ["Time Tracking", "Attendance Management", "Productivity Analytics", "Team Management"],
      status: "Live",
      type: "Web & Mobile"
    },
    {
      name: "Churchie",
      tagline: "AI feedback and engagement tool",
      description: "An innovative AI-powered platform that enhances church engagement through intelligent feedback systems, community interaction, and spiritual growth tracking.",
      icon: MessageCircle,
      logo: "/logo.JPEG", // Using main logo as fallback
      color: "from-orange-500 to-yellow-500",
      features: ["AI Feedback", "Community Engagement", "Spiritual Growth", "Event Management"],
      status: "Live",
      type: "Web & Mobile"
    }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our innovative applications designed to solve real-world problems and enhance 
            digital experiences across various industries and communities.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 border-0 bg-white group-hover:scale-105 overflow-hidden">
                  {/* Product Header */}
                  <CardHeader className="pb-4 relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden bg-white border-2 border-gray-100">
                        {product.logo ? (
                          <Image
                            src={product.logo}
                            alt={`${product.name} Logo`}
                            width={48}
                            height={48}
                            className="object-contain"
                          />
                        ) : (
                          <div className={`w-12 h-12 bg-gradient-to-r ${product.color} rounded-lg flex items-center justify-center`}>
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {product.status}
                        </Badge>
                        <div className="flex items-center text-xs text-gray-500">
                          {product.type === "Mobile" ? (
                            <Smartphone className="h-3 w-3 mr-1" />
                          ) : (
                            <Globe className="h-3 w-3 mr-1" />
                          )}
                          {product.type}
                        </div>
                      </div>
                    </div>
                    
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-givify-purple transition-colors duration-300">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="text-sm font-medium text-givify-orange">
                      {product.tagline}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {product.features.map((feature, featureIndex) => (
                          <motion.div
                            key={feature}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.05) }}
                            viewport={{ once: true }}
                            className="flex items-center text-xs text-gray-600"
                          >
                            <div className={`w-1.5 h-1.5 bg-gradient-to-r ${product.color} rounded-full mr-2`}></div>
                            {feature}
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors duration-200"
                      >
                        Learn More
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-givify-purple text-givify-purple hover:bg-givify-purple hover:text-white transition-all duration-200"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-givify-purple/10 to-givify-orange/10 rounded-2xl p-8 border border-givify-purple/20">
            <h3 className="text-2xl font-bold mb-4">
              Interested in Our Products?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Want to see our products in action or discuss a custom solution for your business? 
              We&apos;d love to show you what we can build together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gradient-purple-orange text-white hover:opacity-90 transition-opacity px-8 py-6 text-lg font-semibold"
              >
                Request Demo
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-givify-purple text-givify-purple hover:bg-givify-purple hover:text-white transition-all duration-300 px-8 py-6 text-lg font-semibold"
              >
                Custom Development
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
