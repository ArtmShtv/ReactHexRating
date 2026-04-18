import { useState } from "react";

function CreateProduct({ onCreated }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Loading...");

    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/v1/product/create/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            price: Number(price),
          }),
        }
      );

      if (!res.ok) throw new Error("Error " + res.status);

      const createdProduct = await res.json();

      // optimistic update
      onCreated(createdProduct);

      setName("");
      setPrice("");
      setStatus("Created");
    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">Create</button>

      <p>{status}</p>
    </form>
  );
}

export default CreateProduct;