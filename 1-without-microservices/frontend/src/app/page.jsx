import Pay from "@/components/Pay";
import Recommendations from "@/components/Recommendations";
import { Minus } from "lucide-react";
import Image from "next/image";

const Page = () => {
  const cart = [
    {
      id: 1,
      name: "Nike Air Max",
      price: 129.9,
      image: "/product1.png",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 2,
      name: "Adidas Superstar Cap",
      price: 29.9,
      image: "/product2.png",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 3,
      name: "Puma Yellow T-Shirt",
      price: 49.9,
      image: "/product3.png",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
  ];
  return (
    <div className="mb-16">
      {/* Hero Section */}
      <section className="mb-16 rounded-2xl bg-gradient-to-r from-card to-zinc-900 p-12 text-center border border-primary/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <h1 className="text-5xl font-black mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
          Experience the Future
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Welcome to <span className="text-primary font-bold">Singh Shop</span>. Premium products curated by AI for your sophisticated lifestyle.
        </p>
      </section>

      <div className="flex flex-col lg:flex-row justify-between gap-16">
        <div className="flex flex-col gap-8 w-full lg:w-2/3">
          <h2 className="text-2xl font-bold border-l-4 border-primary pl-4">Your Selection</h2>
          {cart.map((item) => (
            <div key={item.id} className="flex gap-6 bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 shadow-lg group">
              <div className="relative overflow-hidden rounded-lg">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={200}
                  height={150}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  quality={100}
                />
              </div>
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <h2 className="text-2xl font-black text-primary">
                    ${item.price.toFixed(2)}
                  </h2>
                  <button className="flex items-center gap-2 bg-red-900/20 hover:bg-red-900/40 text-red-400 px-3 py-1.5 rounded-md transition-colors border border-red-900/30">
                    <Minus className="w-4 h-4" />
                    <span className="text-xs font-semibold">Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* AI Recommendations */}
          <Recommendations cart={cart} />

        </div>
        <div className="w-full lg:w-1/3">
          <Pay cart={cart} />
        </div>
      </div>
    </div>
  );
};

export default Page;
