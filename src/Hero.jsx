import { motion } from "framer-motion";
function Hero() {
  return (
    <>
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center py-20 px-4">
        <div>
          <h1 className="text-4xl font-bold">
            Learn Programming The Smart Way
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Build real world development skills with structured online courses.
          </p>

          <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg">
            Start Learning
          </button>
        </div>

        <motion.img
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          src="https://picsum.photos/500/400"
          className="rounded-xl"
        />
      </section>
    </>
  );
}

export default Hero;
