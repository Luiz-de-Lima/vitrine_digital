"use client";
import { useState, useEffect } from "react";
import PurchaseModal from "@/components/PurchaseModal";
import Header from "@/components/Header";
import { getProduct } from "@/services/services";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getProduct()
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  if (isLoading) {
    return <p role="status" className="p-8 text-center">Carregando produtos...</p>;
  }

  if (failed) {
    return (
      <main className="p-8 text-center">
        <p role="alert">Não foi possível carregar o catálogo.</p>
        <button
          type="button"
          className="mt-4 rounded bg-indigo-600 px-4 py-2 text-white"
          onClick={() => {
            setFailed(false);
            setIsLoading(true);
            setAttempt((value) => value + 1);
          }}
        >
          Tentar novamente
        </button>
      </main>
    );
  }

  if (!products.length) {
    return <p role="status" className="p-8 text-center">Nenhum produto disponível.</p>;
  }

  return (
    <main className="container mx-auto p-8">
      {selectedProduct && (
        <PurchaseModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
      <Header />

      <div
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8"
        data-cy="product-catalog"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-lg shadow-xl flex flex-col items-center h-full text-center hover:shadow-2xl transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-contain mb-4"
            />
            <div className="flex-grow">
              <h1 className="text-lg font-semibold mb-2">{product.title}</h1>
              <p className="text-xl text-green-600 mb-4">${product.price}</p>
              <p className="text-gray-500 mb-6">{product.description}</p>
            </div>
            <button
              onClick={() => setSelectedProduct(product)}
              className="w-full mt-4 px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-green-700 transition"
            >
              Comprar Agora
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
