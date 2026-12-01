export default function Signup({ closemodal }) {

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">

      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl relative">

        <button
          onClick={closemodal}
          className="absolute top-3 right-4 text-gray-500 text-2xl"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Account
        </h2>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-2 rounded-md"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded-md"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded-md"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md"
          >
            Sign Up
          </button>

        </form>

      </div>
    </div>
  );
}