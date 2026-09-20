import Image from "next/image"

const Home = () => {
  return (
    <main className="site-main">
      {/* hero section */}
      <section className="hero">
        <div className="hero__collage">
          <Image src="/top/first_view.jpg" alt="" width={1920} height={1280} sizes="1440" className="pc-only" fetchPriority="high" />
          <Image src="/top/first_view_sp.jpg" alt="" width={872} height={1280}sizes="100vw"  className="sp-only" />
        </div>
        <div className="hero__content">
          <h1 className="hero__title hero__content-item">
            Discover Local <span className="hero__title-highlight">Jobs</span> Through <span className="hero__title-highlight">Video</span>
          </h1>
          <div className="hero__logo-mark hero__content-item">
            <Image src="/logo.png" alt="Media Job Logo" width={1814} height={624}sizes="221px"  />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
