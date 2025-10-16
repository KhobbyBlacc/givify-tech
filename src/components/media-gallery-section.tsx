"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Camera, 
  Video, 
  Image as ImageIcon, 
  X,
  ExternalLink,
  Play
} from "lucide-react";

const MediaGallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const mediaItems = [
    {
      id: 1,
      type: "photography",
      title: "Corporate Event Photography",
      description: "Professional coverage of business conferences and corporate gatherings",
      category: "Event Photography",
      icon: Camera,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      type: "videography",
      title: "Product Launch Video",
      description: "Dynamic video production showcasing new product features and benefits",
      category: "Video Production",
      icon: Video,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      type: "photography",
      title: "Portrait Session",
      description: "Professional headshots and corporate portraits for business profiles",
      category: "Portrait Photography",
      icon: Camera,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      type: "videography",
      title: "Brand Story Video",
      description: "Compelling brand narrative through cinematic storytelling",
      category: "Brand Video",
      icon: Video,
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      type: "photography",
      title: "Event Documentation",
      description: "Comprehensive coverage of conferences, workshops, and seminars",
      category: "Event Coverage",
      icon: Camera,
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      type: "videography",
      title: "Social Media Content",
      description: "Engaging short-form videos optimized for social media platforms",
      category: "Social Media",
      icon: Video,
      color: "from-pink-500 to-rose-500"
    }
  ];

  const categories = ["All", "Event Photography", "Video Production", "Portrait Photography", "Brand Video", "Event Coverage", "Social Media"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? mediaItems 
    : mediaItems.filter(item => item.category === activeCategory);

  return (
    <section id="media" className="py-20 bg-white">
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
            Our <span className="gradient-text">Media Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of photography and videography work. From corporate events to brand storytelling, 
            we capture moments that matter and create visual narratives that engage and inspire.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`transition-all duration-200 ${
                activeCategory === category
                  ? "gradient-purple-orange text-white"
                  : "border-givify-purple text-givify-purple hover:bg-givify-purple hover:text-white"
              }`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={`${activeCategory}-${item.id}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(item.id)}
                >
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 h-64 group-hover:shadow-2xl transition-all duration-300">
                    {/* Placeholder Image */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 font-medium">{item.title}</p>
                      </div>
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.type === "videography" ? (
                          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                            <Play className="h-8 w-8 text-givify-purple ml-1" />
                          </div>
                        ) : (
                          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                            <ImageIcon className="h-8 w-8 text-givify-purple" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className={`bg-gradient-to-r ${item.color} text-white border-0`}>
                        {item.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-givify-purple transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Modal for Image/Video View */}
        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl w-full p-0">
            {selectedImage && (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white"
                  onClick={() => setSelectedImage(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
                
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-givify-purple to-givify-orange rounded-full mx-auto mb-4 flex items-center justify-center">
                      {mediaItems.find(item => item.id === selectedImage)?.type === "videography" ? (
                        <Play className="h-12 w-12 text-white ml-1" />
                      ) : (
                        <ImageIcon className="h-12 w-12 text-white" />
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {mediaItems.find(item => item.id === selectedImage)?.title}
                    </h3>
                    <p className="text-gray-600">
                      {mediaItems.find(item => item.id === selectedImage)?.description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-givify-purple/10 to-givify-orange/10 rounded-2xl p-8 border border-givify-purple/20">
            <h3 className="text-2xl font-bold mb-4">
              Need Professional Media Services?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              From event photography to brand videos, we create compelling visual content that tells your story 
              and engages your audience. Let&apos;s discuss your media needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gradient-purple-orange text-white hover:opacity-90 transition-opacity px-8 py-6 text-lg font-semibold"
              >
                Get Quote
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-givify-purple text-givify-purple hover:bg-givify-purple hover:text-white transition-all duration-300 px-8 py-6 text-lg font-semibold"
              >
                View Portfolio
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MediaGallerySection;
