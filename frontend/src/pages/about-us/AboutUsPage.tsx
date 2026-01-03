export function AboutUsPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="app-container relative z-10 items-center py-20">
        <About
          header="PCiEvolution"
          description="Here at PCiEvolution, we value customer satisfaction by providing the most effective and efficient solutions to their computer system needs. Whether it’s for gaming or professional needs, PCiEvolution makes no compromises to ensure the highest quality in our products to meet customers' demands. "
        />

        <About
          header="Our story and mission"
          description="From gamers to enthusiasts and now experts. We at PCiEvolution, were all once like our customer base. Wanting to build our dream computers and going through every hoops of it, we have acquired the best knowledge through dedication and experimentation. Today, we strive to challenge the industry by providing excellent prices to performance systems and providing an easy and stress-free process with our expertise and a shortcut for students, gamers, creators and professionals to help achieve their needs. "
        />

        <About
          header="Our promise"
          description="Every system is built by our certified technicians with years of experience, in which we will always try to surpass customer expectations. The system will also go through rigorous testing, including synthetic and real-life benchmarks to create the best “plug and play” experience. Our customer services are passionate and would be pleased to guide you along the way of starting your PC journey."
        />

        <About
          header="Our commitment"
          description="We are 100% based in Canada from Montreal. We provide our passionate and enthusiastic team of employees the best work conditions as well as livable wages to ensure customers will receive the best quality products and staff interaction possible from a small business. Every single support is greatly appreciated so that we can give back to the community."
        />
      </section>
    </div>
  );
}

function About({ header, description }: { header: string; description: string }) {
  return (
    <div className="py-14 lg:py-5">
      <div className="group relative w-full overflow-hidden">
        <h1 className="mb-3 text-2xl font-bold">{header}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
