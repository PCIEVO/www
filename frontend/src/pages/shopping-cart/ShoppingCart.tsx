import { Button } from "@shared/components/Button";
import { Link } from "react-router-dom";

export function ShoppingCart() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <section className="relative z-10">
        <div className="app-container flex justify-between py-14 lg:py-20">
          <div className="mt-10">
            <EmptyCart />
          </div>
          <div>
            <SummaryAside />
          </div>
        </div>
      </section>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="m-auto flex flex-col text-center">
      <h1 className="text-4xl font-bold">Your Shopping cart is empty</h1>
      <Link to="/">
        <Button className="m-auto mt-5 max-w-40" variant="pcievo">
          Continue Shopping
        </Button>
      </Link>
    </div>
  );
}

function SummaryAside() {
  return (
    <div className="flex max-w-100 flex-col rounded-md border border-white/10 bg-black/18 p-5 p-6 shadow-[0_35px_90px_rgba(0,0,0,0.55)] transition hover:border-white/15">
      <h1 className="text-4xl font-bold text-white">Summary</h1>
      <div className="my-5 grid grid-cols-2">
        <p className="text-xl font-semibold text-white">Subtotal: </p>
        <p className="text-xl font-semibold text-white"></p>

        <p className="text-md text-white">Shipping:</p>
        <p className="text-md text-white">Estimated at checkout</p>

        <p className="text-md text-white">Taxes:</p>
        <p className="text-md text-white">Estimated at checkout</p>

        <p className="mt-10 text-xl font-semibold text-white">Estimated total:</p>
        <p className="mt-10 text-xl font-semibold text-white"></p>
      </div>

      <Link to="/check-out" className="w-full text-center">
        <Button className="w-full" variant="pcievo">
          Proceed to checkout
        </Button>
      </Link>
    </div>
  );
}
