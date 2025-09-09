import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";

const LogosCarousel = () => {
  // Using more realistic company placeholder logos
  const logos = [
    { name: "TechCorp", url: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=40&fit=crop&crop=center" },
    { name: "InnovateLab", url: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=40&fit=crop&crop=center" },
    { name: "DesignStudio", url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=40&fit=crop&crop=center" },
    { name: "StartupX", url: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&h=40&fit=crop&crop=center" },
    { name: "FutureTech", url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&h=40&fit=crop&crop=center" },
    { name: "CloudSys", url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=120&h=40&fit=crop&crop=center" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-16 lg:py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We've partnered with amazing companies to create exceptional digital experiences
          </p>
        </motion.div>

        <div className="relative">
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-gray-50 to-transparent z-10" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-gray-50 to-transparent z-10" />
          
          <Marquee
            pauseOnHover
            speed={40}
            gradient={false}
            className="py-4"
          >
            {logos.concat(logos).map((logo, idx) => (
              <motion.div
                key={`${logo.name}-${idx}`}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="mx-8 lg:mx-12 flex items-center justify-center"
              >
                <div className="w-32 h-16 bg-white rounded-lg shadow-sm border border-gray-200 flex items-center justify-center group hover:shadow-md transition-all duration-300">
                  <span className="text-gray-700 font-semibold text-sm group-hover:text-gray-900 transition-colors">
                    {logo.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </Marquee>
        </div>

        {/* Additional trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium">99% Client Satisfaction</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium">On-Time Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm font-medium">Award-Winning Design</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default LogosCarousel;