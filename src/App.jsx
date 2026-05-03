import { useState, useEffect } from "react";

export default function App() {
  const response = {
    page: 1,
    results: [
      {
        id: 1,
        title:
          "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        body: "quia et suscipit suscipit recusandae consequuntur expedita",
        image: "https://picsum.photos/500",
      },
      {
        id: 2,
        title: "qui est esse",
        body: "est rerum tempore vitae sequi sint nihil reprehenderit",
        image: "https://picsum.photos/500",
      },
      {
        id: 3,
        title: "ea molestias quasi exercitationem repellat",
        body: "et iusto sed quo iure voluptatem occaecati",
        image: "https://picsum.photos/500",
      },
      {
        id: 4,
        title: "eum et est occaecati",
        body: "ullam et saepe reiciendis voluptatem adipisci",
        image: "https://picsum.photos/500",
      },
      {
        id: 5,
        title: "nesciunt quas odio",
        body: "repudiandae veniam quaerat sunt sed",
        image: "https://picsum.photos/500",
      },
    ],
  };


  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} is divisible by 10`);
    }
  }, [count]);


  const Navbar = () => (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 text-white">
      <h1 className="font-bold text-lg">Saddam Titanio</h1>
      <div className="flex gap-6">
        <a href="#">Home</a>
        <a href="#">Profile</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  );

  const Card = ({ title, body, image }) => (
    <div className="bg-white shadow-md rounded-xl overflow-hidden">
      <img src={image} alt="card" className="w-full h-40 object-cover" />
      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{title}</h2>
        <p className="text-gray-600 text-sm">{body}</p>
      </div>
    </div>
  );

  const Counter = () => (
    <div className="flex flex-col items-center gap-3 py-10">
      <h2 className="text-xl font-semibold">Counter Demo</h2>
      <p className="text-2xl">{count}</p>
      <div className="flex gap-3">
        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-blue-300 rounded"
        >
          -
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Reset
        </button>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-300 rounded"
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <Counter />

      <div className="p-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {response.results.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            body={item.body}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}