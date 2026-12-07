
import bannerBackground from "../assets/sacim_banner.jpeg";

function Banner() {
  return (
    <section
      className="relative isolate w-full overflow-hidden bg-sacim-blue-dark"
      aria-label="SACIM"
    >
      <img
        className="block h-auto w-full object-contain"
        src={bannerBackground}
        alt=""
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 bg-sacim-blue-dark/30"
        aria-hidden="true"
      />
    </section>
  );
}

export default Banner;
