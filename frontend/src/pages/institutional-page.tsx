import { Link } from "react-router-dom";
import Button from "../components/ui/button";
import sacimIcon from "/favicon.png";

const links = [
  { label: "Quem somos", to: "/about" },
  { label: "História", to: "/history" },
  { label: "Diretoria e gestão", to: "/board" },
];

const institutionalImage: string | null = null;

function InstitutionalPage() {
  return (
    <main className="identity-page pb-12">
      <div className="intro">
        <div>
          <h1 className="!leading-tight !tracking-normal">
            SACIM: Secretaria Acadêmica do ICMC
          </h1>
          <p className="w-full text-base leading-relaxed text-black">
            A maior secretaria acadêmica da USP São Carlos desde 2002!!
            <br />
            Representamos e apoiamos os estudantes do ICMC garantindo a
            permanência dos alunos com qualidade e dignidade.
          </p>
        </div>
      </div>

      <div className="mx-auto -mt-6 mb-6 h-56 w-full max-w-md overflow-hidden bg-neutral-300">
        {institutionalImage && ( // se não tiver imagem renderiza o quadradão cinza
          <img
            src={institutionalImage}
            alt="SACIM"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <p className="w-full text-justify leading-relaxed text-black">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi placerat dictum eros,
        nec fringilla tellus faucibus at. Proin dapibus lacus sed elit aliquet tristique. 
        Integer vulputate, urna quis eleifend lacinia, lacus mi laoreet justo, in malesuada
        est nunc eu nibh. Donec sagittis blandit enim, a iaculis tellus ultricies eget. 
        Quisque pulvinar feugiat augue eu sagittis. Aenean vitae nisi vel dui venenatis 
        ultrices. Aenean venenatis elit sed sem ultrices, in eleifend eros egestas. 
        Aenean pharetra urna et augue ullamcorper, at aliquet turpis elementum.
        Mauris sed suscipit mi. Pellentesque dapibus id ex ut iaculis. Nam vel
        arcu consequat, sollicitudin quam luctus, egestas odio. Praesent eu odio
        egestas, tempus ex eget, convallis ante. <br /><br />Integer ultricies sagittis malesuada.
         Donec ornare turpis eu quam pellentesque pellentesque. Praesent urna lectus, 
         interdum vitae nibh a, accumsan sagittis dolor. Fusce volutpat lacus urna, in molestie 
         tortor cursus commodo. Donec molestie cursus tincidunt. Nunc risus ex, auctor finibus 
         lectus id, mattis vestibulum est. Mauris ut iaculis sem. Mauris quam purus, mollis non 
        sapien ac, placerat semper tellus. Pellentesque ac hendrerit neque, quis sollicitudin
        est. Sed laoreet feugiat est, sed egestas nisi. Donec suscipit egestas ipsum. Nulla 
        suscipit eget nisi ac tincidunt. Suspendisse id quam ut tellus consectetur fringilla
         ac vel nisi. Duis nec pulvinar mi, vel elementum nibh.
      </p>

      <section className="mt-10">
        <h2 className="mb-6 font-display text-[28px] leading-tight text-sacim-blue-dark">
          Conheça mais sobre a SACIM
        </h2>

        <div className="flex flex-wrap gap-5 pl-4">
          {links.map(({ label, to }) => (
            <Link key={label} to={to} className="inline-block">
              <Button
                variant="primary"
                className="w-72 !justify-start gap-3 uppercase !text-white"
              >
                <img
                  src={sacimIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 object-contain"
                />
                {label}
              </Button>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default InstitutionalPage;