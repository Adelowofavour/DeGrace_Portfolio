export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-500 text-white flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl sm:text-6xl font-bold">Adelowo Favour</h1>
        <h2 className="text-xl sm:text-2xl font-medium">Backend Developer</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-100">
          A backend developer specializing in <span className="font-semibold">Fastify</span>, 
          <span className="font-semibold"> Node.js</span>, <span className="font-semibold">MongoDB</span>, 
          and also a <span className="font-semibold">WordPress developer</span>. 
          Currently studying <span className="font-semibold">Medical Biochemistry</span> at 
          Kwara State University (300 level).
        </p>
      </section>

      {/* Tech Stack */}
      <section className="mt-12">
        <h3 className="text-2xl font-semibold mb-4 text-center">🛠️ Tech Stack</h3>
        <div className="flex flex-wrap gap-4 justify-center">
          {["Fastify", "Node.js", "MongoDB", "WordPress", "TypeScript"].map((tech) => (
            <span key={tech} className="px-4 py-2 bg-white/20 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-16 w-full max-w-3xl">
        <h3 className="text-2xl font-semibold mb-6 text-center">🚀 Projects</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-6 bg-white/10 rounded-xl hover:scale-105 transition">
            <h4 className="font-semibold text-lg">Bookify API</h4>
            <p className="text-sm text-gray-200">An API built for managing book collections efficiently.</p>
          </div>
          <div className="p-6 bg-white/10 rounded-xl hover:scale-105 transition">
            <h4 className="font-semibold text-lg">TaskManager API</h4>
            <p className="text-sm text-gray-200">A task management system with CRUD operations and user auth.</p>
          </div>
        </div>
      </section>

      {/* Contributions */}
      <section className="mt-16 text-center max-w-2xl">
        <h3 className="text-2xl font-semibold mb-4">💡 Contributions</h3>
        <p className="text-gray-100">
          I’ve contributed to <span className="font-semibold">11+ private repositories</span> 
          including projects like <span className="italic">ZRU</span>, <span className="italic">Zed_API</span>, and <span className="italic">SchoolCbt</span>.
        </p>
      </section>

      {/* Contact */}
      <section className="mt-16 text-center space-y-2">
        <h3 className="text-2xl font-semibold">📬 Contact</h3>
        <p>Email: <a href="mailto:favouradelowo8@gmail.com" className="underline">favouradelowo8@gmail.com</a></p>
        <p>GitHub: <a href="https://github.com/Adelowofavour" target="_blank" className="underline">github.com/Adelowofavour</a></p>
        <p>LinkedIn: <span className="underline">Adelowo Favour</span></p>
      </section>
    </main>
  );
}
