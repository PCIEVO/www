import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQPage() {
  return (
    <div className="py-30">
      <Categories
        title="Computers"
        navItems={[
          {
            subCategory: "What kind of PC do you offer?",
            dropdown: [
              "At PCiEvolution, we offer prebuilt computers that we carefully researched the market to ensure that we offer the best price to performance systems at any given price points. We will always prioritize the maximum value our customers will be receiving.",
              "We also offer the option to have your computer custom built. Custom built computers can be created from our 'Customize your own PC page!'."
            ]
          },
          {
            subCategory: "What is the difference between Gaming PCs and Workstations?",
            labelDescriptions: [
              {
                label: "Gaming PCs: ",
                descriptions: [
                  "Our prebuilt gaming computers such as Casual, Enthusiast and Endgame are built to offer the best value for gaming performances. We strive to ensure that they will provide a smooth experience for all gaming scenarios they are intended for and to be easily compatible with high refresh rate monitors of their respective recommended resolutions."
                ]
              },
              {
                label: "Workstations: ",
                descriptions: [
                  "Our workstations such as the Hobbyist, Amateur and the Professional are targeted to an audience ranging from editing projects for fun up to creating content as a professional.  These systems are tuned to ensure the smoothest workflow and long term reliability.",
                  "Such tasks would be picture and video editing, 2D/3D/CAD design, software and game development.",
                  "Hobbyist : Systems that are made for light editing or once in a while projects. ",
                  "Amateur: Systems will provide performance to handle mid-to large scale projects with incredible rendering speed. Recommended for small freelancers.",
                  "Professional: Systems that are designed to deliver the maximum rendering speed. Professional tier PCs will handle any size of projects without any compromises."
                ]
              }
            ]
          },
          {
            subCategory: "What if I need a system that meets very particular needs?",
            dropdown: [
              "If you need specially desgined computer to meet your standards and needs, feel free to contact us at inquiry@pcievo.ca"
            ]
          },
          {
            subCategory: "What if I make a mistake in my custom built PC?",
            dropdown: [
              "Our custom build page is designed to make sure every part is compatible. In the event, you may make a mistake, we always revise the component lists in the order before beginning the assembly process. A PCiEvolution representative will contact you if any adjustments needed to be made."
            ]
          },
          {
            subCategory:
              "What if I want a very particular part that isn't available at PCiEvolution in my custom built PC?",
            dropdown: [
              "Contact us at inquiry@pcievo.ca for special orders. We will discuss with you and verify availability and compatibility for said parts."
            ]
          }
        ]}
      />

      <Categories
        title="Shipping"
        navItems={[
          {
            subCategory: "How does shipping work?",
            dropdown: [
              "We will carefully and securely package the PC with expanding foam to protect the inner components and shockproof foam on the exterior of the case. The box will be tape sealed to ensure no tampering have been done before shipping.",
              "Signature is required upon delivery."
            ]
          },
          {
            subCategory: "How long does it take to process my order?",
            dropdown: [
              "Receving and completion of the order should normally be processed with a minimum of 2 days up to 1-2 weeks of the order date.  Holidays or busier periods will be notified on the website if order processes take longer.",
              "Special orders may also extend the regular process delays.",
              "All our orders will go through these exact steps: Parts review, Assembly, Stress testing, Packaging and Shipping.",
              "Shipping estimates details will be provided at checkout."
            ]
          }
        ]}
      />

      <Categories
        title="Technical Support"
        navItems={[
          {
            subCategory: "How do I unpack the PC properly?",
            dropdown: [
              "When opening the box, remove any accessories first to ensure you can remove the PC from its box as safely as possible. After taking out the PC, remove shockproof foam and plastic covering the system. Remove the side panel to remove the expanding foam protecting the components."
            ]
          },
          {
            subCategory: "How do I connect my peripherals and screens?",
            dropdown: [
              "Connect all USB related peripherals to the available USB ports whether on the case or at the back of the computer on the motherboard. For screens, connect your display cables into the graphics card situated behind the computer under the motherboard. Graphics card are equiped HDMI and Displayplay Ports."
            ]
          },
          {
            subCategory: "My computer isn't powering on!",
            dropdown: [
              "Assure  that the power cable is properly connected to the computer's power supply and that it is switched to its ON state. Confirm that the power outlet being used is functioning with another device."
            ]
          }
        ]}
      />

      <Categories
        title="Legal"
        navItems={[
          {
            subCategory: "How is my data being used?",
            dropdown: [
              "We only utilize the provided data such as payments, shipping details and user information to process your orders. We do not sell our customers data"
            ]
          }
        ]}
      />
    </div>
  );
}

type LabelDescription = {
  label: string;
  descriptions: string[];
};

type Card = {
  subCategory: string;
  labelDescriptions?: LabelDescription[];
  dropdown?: string[];
};

function Categories({
  navItems,
  title = "Insert title here"
}: {
  navItems: Card[];
  title: string;
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const toggle = (label: string) => {
    setExpanded((p) => ({ ...p, [label]: !p[label] }));
  };

  const renderLinksForItem = (item: Card) => {
    if (item.labelDescriptions) {
      const labelDescriptions = item.labelDescriptions;
      return (
        <div className="mt-3 space-y-2">
          {labelDescriptions.map((labelDescription) => (
            <div>
              <div className="text-[21px] font-semibold tracking-wider text-white/60 uppercase">
                {labelDescription.label}
              </div>
              <div className="space-y-1 py-3">
                {labelDescription.descriptions.map((line, index) => (
                  <span key={index} className="block pb-3 text-lg font-medium text-white/90">
                    {" - "}
                    {line}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (item.dropdown) {
      return (
        <div className="mt-3 space-y-1">
          <div className="rounded-xl text-sm text-white/80">
            {item.dropdown.map((line, index) => (
              <p key={index} className="pb-3 text-lg font-medium text-white/90">
                {" - "}
                {line}
              </p>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <>
      <div
        className={["backdrop-blur-md", "bg-black/60", "transition-opacity duration-200"].join(" ")}
      />

      <aside
        className={[
          "app-container mb-15 rounded-md",
          "bg-neutral-950/95",
          "shadow-[0_30px_80px_rgba(0,0,0,0.8)]",
          "transition-transform duration-200 ease-out",
          "md:inset-y-0 md:right-0 md:left-auto md:max-w-[85vw]",
          "md:border-l md:border-white/10"
        ].join(" ")}
        aria-hidden={!open}
      >
        <div className="max-h-[calc(100dvh-64px)] overflow-y-auto px-4 py-4">
          <h1 className="py-8 text-4xl font-bold">{title}</h1>
          <div className="space-y-2">
            {navItems.map((item) => {
              const isExpanded = !!expanded[item.subCategory];

              return (
                <div
                  key={item.subCategory}
                  className="rounded-2xl border border-white/10 bg-black/20"
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.subCategory)}
                    className="flex w-full items-center justify-between px-4 pt-3 text-sm text-white/80"
                    aria-expanded={isExpanded}
                  >
                    <span className="text text-2xl font-medium text-white/90">
                      {item.subCategory}
                    </span>
                    <ChevronDown
                      className={[
                        "min-h-6 min-w-6 text-white/45 transition-transform",
                        isExpanded ? "rotate-180" : ""
                      ].join(" ")}
                    />
                  </button>
                  <div
                    className={[
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    ].join(" ")}
                  >
                    <div className="overflow-hidden px-4 pb-4">{renderLinksForItem(item)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
