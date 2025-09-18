import Image from "next/image";

export default function HomePage() {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-3xl font-bold">Hi, I’m John Doe 👋</h2>
      <p className="text-lg text-gray-600">A Frontend Developer & Designer</p>

      <div className="flex justify-center">
        <Image
          src="/profile.jpg"
          alt="Profile Picture"
          width={200}
          height={200}
          className="rounded-full shadow-lg"
          priority
        />
      </div>

      <p className="max-w-2xl mx-auto text-gray-700">
        Welcome to my portfolio website. I love building modern web apps with
        Next.js, Tailwind CSS, and TypeScript. Explore my work and get in touch!
      </p>
    </div>
  );
}
