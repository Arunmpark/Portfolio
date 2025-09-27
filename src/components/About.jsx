import React from 'react';
import { Code2, Palette, Smartphone, Globe } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Full Stack Development",
      description: "Experienced in both frontend and backend technologies, creating complete web solutions."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Passionate about creating intuitive and beautiful user interfaces that enhance user experience."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile First",
      description: "Building responsive applications that work seamlessly across all devices and platforms."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Modern Technologies",
      description: "Staying up-to-date with the latest technologies and best practices in web development."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              Crafting Digital Experiences
            </h3>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                With over 5 years of experience in web development, I specialize in creating 
                modern, scalable, and user-friendly applications using cutting-edge technologies.
              </p>
              <p>
                My journey began with a passion for problem-solving and has evolved into a 
                comprehensive skill set spanning frontend frameworks, backend systems, and 
                database management.
              </p>
              <p>
                I believe in writing clean, maintainable code and creating intuitive user 
                interfaces that not only look great but also provide exceptional user experiences.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">Experience</h4>
                <p className="text-2xl font-bold text-white">5+ Years</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">Projects</h4>
                <p className="text-2xl font-bold text-white">50+ Completed</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gray-700/50 p-6 rounded-xl hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="text-blue-400 mb-4 group-hover:text-purple-400 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold mb-3 text-white">{feature.title}</h4>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;