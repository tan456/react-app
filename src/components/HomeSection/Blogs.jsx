import { useState } from "react";

export default function Blog() {

  const blogs = [
    {
      id: 1,
      heading: "Introduction to React JS",
      description: "Learn the basics of React JS, components, props, and state management.",
      date: "2026-11-01"
    },
    {
      id: 2,
      heading: "Understanding JavaScript",
      description: "Explore JavaScript fundamentals, variables, functions, arrays, and objects.",
      date: "2026-11-03"
    },
    {
      id: 3,
      heading: "Getting Started with Tailwind CSS",
      description: "Learn how to style modern websites using Tailwind CSS utility classes.",
      date: "2026-11-05"
    },
    {
      id: 4,
      heading: "What is HTML?",
      description: "Understand HTML elements, tags, attributes, and webpage structure.",
      date: "2026-11-07"
    },
    {
      id: 5,
      heading: "CSS Flexbox Explained",
      description: "Learn how to create flexible layouts and align elements using CSS Flexbox.",
      date: "2026-11-09"
    },
    {
      id: 6,
      heading: "Introduction to React Hooks",
      description: "Understand useState and useEffect hooks and how they work in React.",
      date: "2026-11-11"
    },
    {
      id: 7,
      heading: "Understanding React Components",
      description: "Learn how to create reusable functional components in React applications.",
      date: "2026-11-13"
    },
    {
      id: 8,
      heading: "JavaScript Array Methods",
      description: "Explore useful array methods like map, filter, find, and reduce.",
      date: "2026-11-15"
    },
    {
      id: 9,
      heading: "Introduction to DOM Manipulation",
      description: "Learn how JavaScript interacts with HTML elements through the DOM.",
      date: "2026-11-17"
    },
    {
      id: 10,
      heading: "React CRUD Operations",
      description: "Learn how to create, read, update, and delete data using React state.",
      date: "2026-11-19"
    }
  ];

  const [search, setSearch] = useState("");

  const filteredBlogs = blogs.filter((elem) =>
    elem.heading.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto p-6">

      <h2 className="text-2xl font-bold mb-6">
        Dynamic Cards
      </h2>

      <input
        className="border w-100 rounded-3xl justify-center px-6 py-2 mr-0 my-4"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {filteredBlogs.map(function(elem) {

          return (
              
          <div
            key={elem.id}
            className="bg-white shadow-lg rounded-lg p-6 border">

            <h3 className="text-xl font-bold mb-2 flex justify-between items-center">
              {elem.heading} 
              <span className="text-sm whitespace-nowrap font-light text-gray-500">{elem.date}</span>
            </h3>

            <p className="text-gray-600">
              {elem.description}
            </p>
          </div>

          )
          
        })}
      </div>
    </div>
  );
}
