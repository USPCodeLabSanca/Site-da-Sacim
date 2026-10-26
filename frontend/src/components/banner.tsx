import sacimLogo from "../assets/sacim-logo1.png";
import bannerBackground from "../assets/sacim-2026.jpeg";

function Banner() {
  return (
    <section
      className="relative isolate flex min-h-24 items-end overflow-hidden bg-sacim-blue-dark px-4 py-3 sm:min-h-[7.5rem] sm:px-6 sm:py-4 md:min-h-56 md:px-8 md:py-5"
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
      <img
        className="ml-auto h-auto w-16 object-contain drop-shadow-md sm:w-20 md:w-24"
        src={sacimLogo}
        alt="SACIM"
      />
    </section>
  );
}

export default Banner;
