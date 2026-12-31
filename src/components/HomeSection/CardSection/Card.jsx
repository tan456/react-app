import { Link } from "react-router-dom";

export const cards = [
  {
    id: 1,
    heading: "Our approach",
    description: "This is the first card."
  },
  {
    id: 2,
    heading: "Built for risk and compliance",
    description: "This is the second card."
  },
  {
    id: 3,
    heading: "Tailored, not templated",
    description: "This is the third card."
  }
];

export default function Card() {
  return (
    <div className="container mx-auto p-6">

      <h2 className="text-2xl font-bold mb-6">
        Static Cards
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {cards.map(function(elem,idx) {

          return (
          <div
            key={idx}
            className="bg-white shadow-lg rounded-lg p-6 border"
          >
            <h3 className="text-xl font-bold mb-2">
              {elem.heading}
            </h3>

            <p className="text-gray-600">
              {elem.description}
            </p>

            {/* <Link
              to={`/card/${elem.id}`}
              className="inline-block bg-blue-500 text-white px-4 py-2 rounded mt-4">
              Read More
            </Link> */}
            <Link
               to={`/card/${elem.heading.replace(/\s+/g, "-")}`}
              className="inline-block bg-blue-500 text-white px-4 py-2 rounded mt-4">
              Read More
            </Link>

          </div>
          )
        })}

      </div>
    </div>
  );
}
