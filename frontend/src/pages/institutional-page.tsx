import Button from "../components/ui/button";

const links = ["Quem somos", "História", "Diretoria e gestão"];

function InstitutionalPage() {
  return (
    <main className="identity-page pb-12">
      <div className="intro">
        <div>
          <h1>SACIM: Secretaria Acadêmica do ICMC</h1>
          <p className="intro-copy max-w-none text-sacim-blue-dark">
            A maior secretaria acadêmica da USP São Carlos desde de 2002!!
            <br />
            Representamos e apoiamos os estudantes do ICMC garantindo a
            permanência dos alunos com qualidade e dignidade.
          </p>
        </div>
      </div>

      <div className="mx-auto my-8 h-36 w-full max-w-[280px] bg-neutral-300" />

      <p className="section-description max-w-none text-justify text-[11px] leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi placerat
        dictum eros, nec fringilla tellus faucibus at. Proin dapibus lacus sed
        elit aliquet tristique. Integer vulputate, urna quis eleifend lacinia,
        lacus mi laoreet justo, in malesuada est nunc eu nibh. Donec blandit
        enim, a iaculis tellus ultricies eget.
      </p>

      <p className="section-description mt-6 max-w-none text-justify text-[11px] leading-relaxed">
        Integer ultricies sagittis malesuada. Donec ornare turpis eu quam
        pellentesque pellentesque. Praesent urna lectus, interdum vitae nibh a,
        accumsan sagittis dolor. Fusce volutpat lacus urna, in molestie tortor
        cursus commodo. Donec molestie cursus tincidunt.
      </p>

      <section className="identity-section mt-10">
        <div className="section-heading">
          <div>
            <h2>Conheça mais sobre a SACIM</h2>
          </div>
        </div>

        <div className="flex max-w-sm flex-col gap-4">
          {links.map((label) => (
            <Button
              key={label}
              variant="primary"
              className="w-full justify-start gap-3 uppercase"
            >
              <span className="brand-mark brand-mark-sm -rotate-[14deg]">
                <span className="bg-sacim-yellow" />
                <span className="bg-sacim-yellow" />
                <span className="bg-sacim-yellow" />
              </span>
              {label}
            </Button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default InstitutionalPage;