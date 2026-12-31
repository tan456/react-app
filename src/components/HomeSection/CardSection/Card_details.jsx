import { useParams, Link } from "react-router-dom";
import {cards} from "./Card.jsx";

export default function CardDetails() {

  // const { id } = useParams();

  // const selectedCard = cards.find(
  //   (elem) => 
  //     elem.id === Number(id)
  // );

  const { heading } = useParams();

  const selectedCard = cards.find(
    (elem) =>
      elem.heading.replace(/\s+/g, "-") === heading
  );

  if (!selectedCard) {
    return <h2>Card not found!</h2>;
  }

  return (
    <div className="container mx-auto p-6">

      <div className="bg-white shadow-lg rounded-lg p-8 border">

        <h2 className="text-3xl font-bold mb-4">
          {selectedCard.heading}
        </h2>

        <p className="text-gray-600 text-lg">
          {selectedCard.description}
        </p>

        <Link
          to="/"
          className="inline-block bg-blue-500 text-white px-4 py-2 rounded mt-6"
        >
          Back to Home
        </Link>

      </div>

    </div>
  );
}