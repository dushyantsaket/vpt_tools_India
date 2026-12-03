
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play, Pause, Shield, Zap, Wrench,
  Gauge, Fuel, Settings, Volume2,
  VolumeX, ArrowUpRight, CheckCircle2
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: '17K RPM',
    subtitle: 'High-speed performance'
  },
  {
    icon: Shield,
    title: 'Industrial Grade',
    subtitle: 'Built for demanding work'
  },
  {
    icon: Gauge,
    title: 'Precision Cutting',
    subtitle: 'Powerful cutting performance'
  },
  {
    icon: Wrench,
    title: 'Heavy Duty',
    subtitle: 'Designed for tough jobs'
  }
];

const specifications = [
  { label: 'Model', value: 'BSC-7200' },
  { label: 'Engine', value: 'Gasoline' },
  { label: 'Category', value: 'Professional' },
  { label: 'Performance', value: '17K RPM*' }
];

const VideoSection = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = async () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      try {
        await videoRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Video playback failed:', error);
      }
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;

    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section
      id="product-video"
      className="relative py-20 md:py-28 bg-[#101010] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '45px 45px'
        }}
      />

      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-red-600/10 blur-[150px] rounded-full" />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-red-600/10 blur-[130px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-red-500/30 bg-red-500/10 mb-6">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-500 font-bold text-xs tracking-[0.3em] uppercase">
              Engineered for Performance
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-none">
            Power in
            <span className="block text-red-600 mt-2">
              Every Cut.
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-base md:text-lg leading-relaxed">
            Discover the BSC-7200 gasoline chainsaw.
            Built for powerful performance, precision and demanding
            cutting applications.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-9"
          >
            <div>
              <p className="text-red-500 font-black tracking-[0.3em] uppercase text-sm mb-4">
                BSC Gasoline PRO Series
              </p>

              <h3 className="text-4xl md:text-5xl font-black text-white uppercase leading-tight">
                BSC-7200
                <span className="block text-gray-500">
                  Unmatched Power
                </span>
              </h3>

              <p className="text-gray-400 text-lg leading-relaxed mt-6 max-w-xl">
                Experience a powerful combination of engineering,
                performance and durability. The BSC-7200 is designed
                for demanding cutting tasks and professional applications.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-red-500/50 transition-all duration-300"
                  >
                    <div className="p-3 rounded-xl bg-red-600/10 text-red-500">
                      <Icon size={25} />
                    </div>

                    <div>
                      <h4 className="text-white font-bold uppercase text-sm">
                        {feature.title}
                      </h4>
                      <p className="text-gray-500 text-xs mt-1">
                        {feature.subtitle}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Specifications */}
            <div className="border-t border-white/10 pt-7">
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-5">
                Product Specifications
              </h4>

              <div className="grid grid-cols-2 gap-y-5">
                {specifications.map((spec) => (
                  <div key={spec.label}>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">
                      {spec.label}
                    </p>
                    <p className="text-white font-bold">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/products"
                className="inline-flex items-center gap-3 px-7 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-black uppercase tracking-widest text-sm transition-all shadow-lg shadow-red-600/20"
              >
                Explore Products
                <ArrowUpRight size={19} />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-3 px-7 py-4 border border-white/20 hover:border-red-500 text-white rounded-xl font-bold uppercase tracking-widest text-sm transition-all"
              >
                Contact Us
              </a>
            </div>
          </motion.div>

          {/* Right video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-red-600/20 blur-3xl opacity-50 group-hover:opacity-100 transition duration-700 rounded-3xl" />

            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl">

              {/* Video header */}
              <div className="flex items-center justify-between px-5 py-4 bg-[#191919] border-b border-white/10">
                <div>
                  <p className="text-white font-black text-sm uppercase tracking-wider">
                    BSC Gasoline PRO
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    Series 7200 Product Demo
                  </p>
                </div>

                <span className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  Live Demo
                </span>
              </div>

              {/* Video */}
              <div className="relative aspect-[9/16] sm:aspect-video bg-black">

                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  poster="https://bscpowertools.com/wp-content/uploads/2024/04/Chainsaw-2-2-scaled.jpg"
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                >
                  <source
                    src="https://bscpowertools.com/wp-content/uploads/2024/02/BSC-7200-Chainsaw.mp4#t=5"
                    type="video/mp4"
                  />
                  Your browser does not support video playback.
                </video>

                {/* Video controls overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                {!isPlaying && (
                  <button
                    onClick={togglePlay}
                    aria-label="Play product video"
                    className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                  >
                    <Play size={30} fill="currentColor" />
                  </button>
                )}

                {/* Bottom controls */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <div>
                    <p className="text-white text-lg font-black uppercase">
                      BSC-7200
                    </p>
                    <p className="text-gray-300 text-xs uppercase tracking-widest">
                      Power. Precision. Performance.
                    </p>
                  </div>

                  <div className="flex gap-2 pointer-events-auto">
                    <button
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-red-600 transition"
                    >
                      {isPlaying ? <Pause size={19} /> : <Play size={19} />}
                    </button>

                    <button
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-red-600 transition"
                    >
                      {isMuted ? <VolumeX size={19} /> : <Volume2 size={19} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Video footer */}
              <div className="grid grid-cols-3 divide-x divide-white/10 bg-[#191919]">
                {[
                  { icon: Zap, label: 'Performance' },
                  { icon: Settings, label: 'Engineering' },
                  { icon: Shield, label: 'Built Tough' }
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-2 py-5 text-gray-400"
                    >
                      <Icon size={20} className="text-red-500" />
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-5 -right-3 md:-right-6 bg-red-600 text-white px-5 py-3 rounded-xl shadow-xl rotate-3">
              <p className="text-[10px] font-bold uppercase tracking-widest">
                Professional
              </p>
              <p className="font-black text-lg uppercase">
                Power Tools
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            'Powerful Performance',
            'Precision Engineering',
            'Professional Equipment',
            'Reliable Design'
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-gray-400">
              <CheckCircle2 size={17} className="text-red-500" />
              <span className="text-xs font-bold uppercase tracking-wider">
                {item}
              </span>
            </div>
          ))}
        </motion.div>

        <p className="text-gray-600 text-xs mt-5 text-center">
          *17K RPM is based on the supplied product claim. Verify against official technical specifications before publishing.
        </p>

      </div>
    </section>
  );
};

export default VideoSection;
