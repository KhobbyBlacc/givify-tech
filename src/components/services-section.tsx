"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Settings, 
  Code, 
  Camera, 
  Monitor, 
  Palette,
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Build powerful, scalable applications that solve real business problems. From web apps to mobile solutions, we deliver software that drives growth.",
      features: ["Web Applications", "Mobile Apps", "API Development", "Database Design"],
      color: "from-blue-500 to-cyan-500",
      price: "From $2,500",
      timeline: "2-8 weeks"
    },
    {
      icon: Zap,
      title: "AI & Automation Solutions",
      description: "Leverage artificial intelligence to automate processes, analyze data, and make smarter business decisions. Transform your operations with cutting-edge AI.",
      features: ["Process Automation", "Data Analytics", "AI Chatbots", "Machine Learning"],
      color: "from-purple-500 to-pink-500",
      price: "From $3,500",
      timeline: "3-12 weeks"
    },
    {
      icon: Settings,
      title: "IT Consulting & Strategy",
      description: "Get expert guidance on technology decisions that impact your bottom line. We help you choose the right tools and strategies for sustainable growth.",
      features: ["Technology Audit", "Digital Strategy", "System Integration", "Cloud Migration"],
      color: "from-green-500 to-emerald-500",
      price: "From $150/hr",
      timeline: "Ongoing"
    },
    {
      icon: Camera,
      title: "Media & Content Creation",
      description: "Professional photography, videography, and content creation services that elevate your brand and engage your audience across all platforms.",
      features: ["Event Photography", "Product Shoots", "Video Production", "Social Media Content"],
      color: "from-orange-500 to-red-500",
      price: "From $500",
      timeline: "1-3 days"
    },
    {
      icon: Monitor,
      title: "Hardware & Infrastructure",
      description: "Complete hardware solutions from procurement to maintenance. Keep your technology infrastructure running smoothly with our expert support.",
      features: ["Hardware Sales", "System Setup", "Maintenance", "Technical Support"],
      color: "from-indigo-500 to-purple-500",
      price: "From $200",
      timeline: "Same day"
    },
    {
      icon: Palette,
      title: "Digital Marketing & Branding",
      description: "Build a strong digital presence that converts visitors into customers. From brand identity to social media strategy, we help you stand out.",
      features: ["Brand Identity", "Social Media", "Content Strategy", "SEO Optimization"],
      color: "from-pink-500 to-rose-500",
      price: "From $800",
      timeline: "2-4 weeks"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-orange-100 rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">Our Services</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Complete <span className="bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">Digital Solutions</span> for Your Business
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From custom software development to AI automation, we provide end-to-end technology solutions 
            that drive real business results. No project is too big or too small.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 border-0 bg-white group-hover:-translate-y-2 relative overflow-hidden">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  
                  <CardHeader className="pb-4 relative">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                        {service.title}
                      </CardTitle>
                    </div>
                    
                    <CardDescription className="text-gray-600 leading-relaxed mb-4">
                      {service.description}
                    </CardDescription>

                    {/* Price & Timeline */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="font-semibold text-gray-900">{service.price}</span>
                      </div>
                      <div className="text-gray-500">{service.timeline}</div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0 relative">
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.05) }}
                          viewport={{ once: true }}
                          className="flex items-center text-sm text-gray-600"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                    
                    <Button
                      variant="outline"
                      className={`w-full border-2 border-transparent bg-gradient-to-r ${service.color} text-white hover:opacity-90 transition-all duration-300 group-hover:shadow-lg`}
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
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
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-purple-600 to-orange-500 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-white rounded-full translate-x-12 translate-y-12"></div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                Ready to Transform Your Business?
              </h3>
              <p className="text-lg text-white mb-8 max-w-2xl mx-auto leading-relaxed">
                Join 50+ businesses that have already transformed their operations with our solutions. 
                Get a free consultation and discover what&apos;s possible for your business.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 transition-all duration-300 px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-purple-600 transition-all duration-300 px-8 py-6 text-lg font-semibold"
                >
                  View Our Portfolio
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-8 mt-8 text-white">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span className="text-sm font-medium">100% Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span className="text-sm font-medium">50+ Happy Clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  <span className="text-sm font-medium">Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
