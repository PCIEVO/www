export function WarrantyReturnRefundPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="app-container relative z-10 items-center py-20">
        <Policy
          header="Warranty Components & Labor"
          descriptions={[
            "PCiEvolution guarantees any components failures and also covers all labors related to repairs and asssembly for the next 3 years from the purchasing date. Please contact us at warranty@pcievolution.ca."
          ]}
          headerSize="32px"
        />

        <p className="font-semibold">Shipping fees are not covered within the base warranty.</p>

        <Policy
          header="Extended warranty"
          descriptions={[
            "Extended warranties will provide the same warranty for an extended period of time with priority service. Please contact us at warranty@pcievolution.ca."
          ]}
        />
        <p className="font-semibold">Shipping fees are covered within the extended warranty.</p>

        <Policy
          header="Return Policies"
          descriptions={[
            "If the customer cancels their order before the PC is shipped or if the customer requests a return 3 days after the date the PC is delivered, they are entitled for a full refund. After the 3-day period, PCiEvolution will acccept returns from customers up to 14 days from the purchase date with an applied restocking fee of 15%. The customer is held responsible of making sure that the return pacakage comprises every piece of accessory and manual that was included in the orginial package. Failure to do so will result in an additional restocking fee of up to 5%. The PC being shipped back to the facilities of PCiEvolution must be received in the original condition, with no evidence of tampering with the parts or altercations with any kinds of settings."
          ]}
          headerSize="32px"
        />

        <Policy
          header="Liability"
          descriptions={[
            "PCiEvolution will not be liable for any shipping costs nor insurance nor any damages done to the pacakge during transit.",
            "Example of such defects, though might not be limited to: Major damage to the packaging while still being sealed, physical damage to the PC, or parts failure. ",
            "This needs to be reported to PCiEvolution within 3 days of reception as stated above. The PC will be assumed to be functioning properly once the 3-day period of reception is passed."
          ]}
        />

        <Policy
          header="Restocking fee"
          descriptions={[
            "Items may apply a restocking fee up to of 15% if returned as opened items within the specified return periods. An additionnal 5% fees will be applicable if accessories included in the original packaging are found missing."
          ]}
        />
      </section>
    </div>
  );
}

function Policy({
  header,
  descriptions,
  headerSize = "24px"
}: {
  header: string;
  descriptions: string[];
  headerSize?: string;
}) {
  return (
    <div className="py-14 lg:py-5">
      <div className="group relative w-full overflow-hidden">
        <h1 style={{ fontSize: headerSize }} className="mb-3 font-bold">
          {header}
        </h1>
        {descriptions.map((description) => (
          <p>{description}</p>
        ))}
      </div>
    </div>
  );
}
