
import { Leaf, Package, RotateCcw, ShieldCheck } from "lucide-react";

const values = [
  {
    icon: Package,
    title: "Free Shipping",
    desc: "On orders over €75",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "30-day returns",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "SSL encrypted",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    desc: "Ethically sourced",
  },
];

function OurValues() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {values.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="
              rounded-3xl
              border
              border-neutral-200
              bg-white
              p-8
              text-center
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-xl
            "
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50">
              <Icon className="h-7 w-7 text-amber-600" />
            </div>

            <h3 className="mt-5 text-base font-semibold tracking-tight text-neutral-900">
              {title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-500">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurValues;
