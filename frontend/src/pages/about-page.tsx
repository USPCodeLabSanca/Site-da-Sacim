const imagem1:  string | null = null;
const imagem2:  string | null = null;


function AboutPage() {

  return(
    <main className="identity-page pb-12">
      <div className="intro -mt-6">
        <h1 className="!text-[36px] !leading-tight !tracking-normal ">
            SOBRE A SACIM
          </h1>
      </div>

      <p className="-mt-12 mb-4 w-full text-justify leading-relaxed text-black">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi placerat dictum eros,
        nec fringilla tellus faucibus at. Proin dapibus lacus sed elit aliquet tristique. 
        Integer vulputate, urna quis eleifend lacinia, lacus mi laoreet justo, in malesuada est nunc eu nibh.
        Donec sagittis blandit enim, a iaculis tellus ultricies eget. Quisque pulvinar feugiat 
        augue eu sagittis. Aenean vitae nisi vel dui venenatis ultrices. Aenean venenatis
        elit sed sem ultrices, in eleifend eros egestas. Aenean pharetra urna et augue 
        ullamcorper, at aliquet turpis elementum. Mauris sed suscipit mi. Pellentesque dapibus
        id ex ut iaculis. Nam vel arcu consequat, sollicitudin quam luctus, egestas odio. 
        Praesent eu odio egestas, tempus ex eget, convallis ante.
      </p>

      <section className="mt-12 flex flex-col gap-8 md:flex-row md:items-center">
        <p className="text-justify leading-relaxed text-black">
          Integer ultricies sagittis malesuada. Donec ornare turpis eu quam pellentesque pellentesque.
          Praesent urna lectus, interdum vitae nibh a, accumsan sagittis dolor. Fusce volutpat lacus urna,
          in molestie tortor cursus commodo. Donec molestie cursus tincidunt. Nunc risus ex, auctor finibus
          lectus id, mattis vestibulum est. Mauris ut iaculis sem. Mauris quam purus, mollis non 
          sapien ac, placerat semper tellus. Integer ultricies sagittis malesuada. Donec ornare turpis eu quam pellentesque pellentesque.
          Praesent urna lectus, interdum vitae nibh a, accumsan sagittis dolor. Fusce volutpat lacus urna,
          in molestie tortor cursus commodo. Donec molestie cursus tincidunt. Nunc risus ex, auctor finibus
        </p>

        <div className="h-64 w-full shrink-0 overflow-hidden bg-neutral-300 md:w-[45%]">
          {imagem1 && (
            <img
              src={imagem1}
              alt="Sobre a SACIM 1"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </section>

        <section className="mt-12 flex flex-col gap-8 md:flex-row-reverse md:items-center">
        <p className="text-justify leading-relaxed text-black">
          Integer ultricies sagittis malesuada. Donec ornare turpis eu quam pellentesque pellentesque.
          Praesent urna lectus, interdum vitae nibh a, accumsan sagittis dolor. Fusce volutpat lacus urna,
          in molestie tortor cursus commodo. Donec molestie cursus tincidunt. Nunc risus ex, auctor finibus
          lectus id, mattis vestibulum est. Mauris ut iaculis sem. Mauris quam purus, mollis non 
          sapien ac, placerat semper tellus.Integer ultricies sagittis malesuada. Donec ornare turpis eu quam pellentesque pellentesque.
          Praesent urna lectus, interdum vitae nibh a, accumsan sagittis dolor. Fusce volutpat lacus urna,
          in molestie tortor cursus commodo. Donec molestie cursus tincidunt. Nunc risus ex, auctor finibus
        </p>

        <div className="h-64 w-full shrink-0 overflow-hidden bg-neutral-300 md:w-[45%]">
          {imagem2 && (
            <img
              src={imagem2}
              alt="Sobre a SACIM 2"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </section>
      <section className="mt-14">
      <h2 className="!mb-4 !text-[34px] !leading-tight !tracking-normal">ESTATUTO</h2>
      <p className="text-justify leading-relaxed text-black">
        Lorem ipsum dolor sit amet, consectetur
         adipiscing elit. Morbi placerat dictum eros, nec fringilla tellus
          faucibus at. Proin dapibus lacus sed elit aliquet tristique. Integer 
          vulputate, urna quis eleifend lacinia, lacus mi laoreet justo, in malesuada
          est nunc eu nibh.Lorem ipsum dolor sit amet, consectetur
         adipiscing elit. Morbi placerat dictum eros, nec fringilla tellus
          faucibus at. Proin dapibus lacus sed elit aliquet tristique. Integer 
          vulputate, urna quis eleifend lacinia, lacus mi laoreet justo, in malesuada
          est nunc eu nibh.
           </p>{/*Aqui devia vir um LINK?*/}
      </section>


    </main>
  );
  }

export default AboutPage;
