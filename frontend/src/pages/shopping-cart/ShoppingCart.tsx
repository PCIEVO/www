import { Button } from "@shared/components/Button";
import { Link } from "react-router-dom";

export function ShoppingCart() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <section className="relative z-10">
        <div className="app-container grid items-center gap-20 py-14 lg:grid-cols-2 lg:py-20">
          <div className="justify-self-center lg:justify-self-start">
            <EmptyCart />
          </div>
          <div className="justify-self-center lg:justify-self-end">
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
      <Button className="m-auto mt-5 max-w-40" variant="pcievo">
        Continue Shopping
      </Button>
    </div>
  );
}

function SummaryAside() {
  return (
    <div className="flex max-w-100 flex-col rounded-md bg-white p-6">
      <h1 className="text-4xl font-bold text-black">Summary</h1>
      <div className="my-5 grid grid-cols-2">
        <p className="justify-self-start text-xl font-semibold text-black">Subtotal: </p>
        <p className="justify-self-end text-xl font-semibold text-black"></p>

        <p className="text-md justify-self-start text-black">Shipping:</p>
        <p className="text-md justify-self-end text-black">Estimated at checkout</p>

        <p className="text-md justify-self-start text-black">Taxes:</p>
        <p className="text-md justify-self-end text-black">Estimated at checkout</p>

        <p className="mt-10 justify-self-start text-xl font-semibold text-black">
          Estimated total:
        </p>
        <p className="mt-10 justify-self-end text-xl font-semibold text-black"></p>
      </div>

      <Link to="/check-out" className="w-full text-center">
        <Button className="w-full" variant="pcievo">
          Proceed to checkout
        </Button>
      </Link>
    </div>
  );
}
