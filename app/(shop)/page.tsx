"use client";

import Button from "@/components/button";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  // function handleIncrement() {
  //   setCount(count + 1);
  //   setCount(count + 1);
  //   setCount(count + 1);
  //   setCount(count + 1);
  // }

  function handleIncrement() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return (
    <main className="flex w-5xl flex-col items-center p-10">
      <h1 className="text-3xl font-bold">Home</h1>
      <div className="flex gap-4 mt-4">
        <Button onClick={handleIncrement}>Counter: {count}</Button>
        <Button type="secondary" onClick={() => alert("Secondary")} disabled>
          Secondary
        </Button>
        <Button type="tertiary" onClick={() => setCount(0)}>
          Reset
        </Button>
      </div>
    </main>
  );
}
