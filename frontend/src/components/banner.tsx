import bannerBackground from "../assets/sacim_banner.jpeg";

function Banner() {
  return (
    <section
      className="relative isolate min-h-20 overflow-hidden bg-sacim-blue-dark sm:min-h-24 md:min-h-28"
      aria-label="SACIM"
    >
      <img
        className="absolute inset-0 -z-20 size-full object-cover object-center"
        src={bannerBackground}
        alt=""
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-sacim-blue-dark/75"
        aria-hidden="true"
      />
    </section>
  );
}

export default Banner;
