import { useEffect, useState } from "react";

export default function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("tea-shop-items");
    return saved
      ? JSON.parse(saved)
      : [
          { name: "Tea", price: 15, qty: 0 },
          { name: "Bun", price: 35, qty: 0 },
          { name: "Cutlet", price: 30, qty: 0 },
          { name: "Halwa", price: 50, qty: 0 },
        ];
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("tea-shop-history");
    return saved ? JSON.parse(saved) : [];
  });

  const [newItem, setNewItem] = useState("");
  const [newPrice, setNewPrice] = useState("");

  useEffect(() => {
    localStorage.setItem("tea-shop-items", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("tea-shop-history", JSON.stringify(history));
  }, [history]);

  const increaseQty = (index) => {
    const updated = [...items];
    updated[index].qty += 1;
    setItems(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...items];
    if (updated[index].qty > 0) updated[index].qty -= 1;
    setItems(updated);
  };

  const updatePrice = (index, value) => {
    const updated = [...items];
    updated[index].price = Number(value);
    setItems(updated);
  };

  const addItem = () => {
    if (!newItem || !newPrice) return;

    setItems([
      ...items,
      {
        name: newItem,
        price: Number(newPrice),
        qty: 0,
      },
    ]);

    setNewItem("");
    setNewPrice("");
  };

  const deleteItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  const totalSales = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const saveDay = () => {
    const today = new Date().toLocaleDateString();

    const dayData = {
      date: today,
      total: totalSales,
    };

    setHistory([dayData, ...history]);

    const reset = items.map((item) => ({
      ...item,
      qty: 0,
    }));

    setItems(reset);

    alert("Day Saved!");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-6 text-brown-700">
          ☕ Dessert Studio Tracker
        </h1>

        <div className="bg-white rounded-2xl shadow p-4 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            Add New Item
          </h2>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              className="border p-3 rounded-lg flex-1"
              placeholder="Item Name"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
            />

            <input
              className="border p-3 rounded-lg w-full sm:w-32"
              type="number"
              placeholder="Price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
            />

            <button
              onClick={addItem}
              className="bg-green-500 text-white px-5 py-3 rounded-lg"
            >
              Add
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => {
            const total = item.price * item.qty;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow p-5"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">
                    {item.name}
                  </h2>

                  <button
                    onClick={() => deleteItem(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>

                <div className="mt-3">
                  <label className="font-medium">
                    Price:
                  </label>

                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) =>
                      updatePrice(index, e.target.value)
                    }
                    className="border p-2 rounded ml-2 w-24"
                  />
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => decreaseQty(index)}
                    className="bg-gray-300 w-10 h-10 rounded-full text-xl"
                  >
                    -
                  </button>

                  <span className="text-xl font-semibold">
                    {item.qty}
                  </span>

                  <button
                    onClick={() => increaseQty(index)}
                    className="bg-green-500 text-white w-10 h-10 rounded-full text-xl"
                  >
                    +
                  </button>
                </div>

                <div className="mt-4 text-lg font-bold">
                  Total: ₹{total}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow p-5 mt-6">
          <h2 className="text-2xl font-bold">
            Overall Sales
          </h2>

          <div className="text-4xl font-bold text-green-600 mt-3">
            ₹{totalSales}
          </div>

          <button
            onClick={saveDay}
            className="mt-5 bg-blue-600 text-white w-full py-4 rounded-xl text-lg"
          >
            Save Day Report
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow p-5 mt-6 mb-10">
          <h2 className="text-2xl font-bold mb-4">
            Sales History
          </h2>

          {history.map((day, index) => (
            <div
              key={index}
              className="border-b py-3 flex justify-between"
            >
              <span>{day.date}</span>
              <span className="font-bold">
                ₹{day.total}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}