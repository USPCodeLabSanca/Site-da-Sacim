import { Link } from "react-router-dom";

interface MilestoneItem {
  id: string;
  yearLabel: string;
  description: string;
  image: string | null;
  imageAlt: string;
  imageOnLeft?: boolean;
}

const historyMilestones: MilestoneItem[] = [
  {
    id: "1",
    yearLabel: "ANO XXXX",
    description:
      "Aliquam suscipit orci sed felis auctor luctus. Duis vel vehicula dolor. Aenean rhoncus eros urna, eu fermentum est sagittis sed. Praesent cursus dignissim lectus a condimentum. Aliquam sed vulputate quam, vitae sagittis odio. Aliquam egestas tempor turpis luctus aliquet. Pellentesque eget iaculis quam. Donec vel gravida ipsum, quis iaculis magna. Donec pharetra mollis felis, vel porttitor leo venenatis vel. Cras id augue et mauris porttitor viverra.",
    image: null,
    imageAlt: "Registro histórico 1",
    imageOnLeft: false,
  },
  {
    id: "2",
    yearLabel: "ANO XXXX",
    description:
      "Aliquam suscipit orci sed felis auctor luctus. Duis vel vehicula dolor. Aenean rhoncus eros urna, eu fermentum est sagittis sed. Praesent cursus dignissim lectus a condimentum. Aliquam sed vulputate quam, vitae sagittis odio. Aliquam egestas tempor turpis luctus aliquet. Pellentesque eget iaculis quam. Donec vel gravida ipsum, quis iaculis magna. Donec pharetra mollis felis, vel porttitor leo venenatis vel. Cras id augue et mauris porttitor viverra.",
    image: null,
    imageAlt: "Registro histórico 2",
    imageOnLeft: true,
  },
  {
    id: "3",
    yearLabel: "ANO XXXX",
    description:
      "Aliquam suscipit orci sed felis auctor luctus. Duis vel vehicula dolor. Aenean rhoncus eros urna, eu fermentum est sagittis sed. Praesent cursus dignissim lectus a condimentum. Aliquam sed vulputate quam, vitae sagittis odio. Aliquam egestas tempor turpis luctus aliquet. Pellentesque eget iaculis quam. Donec vel gravida ipsum, quis iaculis magna. Donec pharetra mollis felis, vel porttitor leo venenatis vel. Cras id augue et mauris porttitor viverra.",
    image: null,
    imageAlt: "Registro histórico 3",
    imageOnLeft: false,
  },
];

function HistoryPage() {
  return (
    <main className="identity-page pb-12">
      <div className="intro -mt-12">
        <h1 className="!text-[36px] !leading-tight !tracking-normal">
          HISTÓRIA
        </h1>
      </div>

      <p className="-mt-12 mb-12 w-full text-justify text-base leading-relaxed text-black">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam est dui, laoreet eget pretium non, auctor vel eros. Nunc in massa magna. Mauris vitae sem non arcu sagittis tempus eget et justo. Morbi lacus enim, volutpat eget libero at, posuere posuere tellus. Integer scelerisque mauris at nunc gravida, efficitur imperdiet odio dictum. Nam nec blandit mauris, ut lobortis erat. Sed vulputate lacus posuere, ullamcorper neque nec, tempus turpis. Ut pharetra pulvinar justo, eget rutrum leo malesuada in. Curabitur iaculis pretium eros, euismod semper purus auctor quis. Nam congue nisi sed elit elementum mollis. Cras iaculis felis a arcu lacinia varius. Proin nec ipsum vestibulum, accumsan eros vel, volutpat magna. Nam quis sodales metus. Suspendisse pharetra porta neque, id blandit felis congue et. Donec dui libero, gravida et convallis quis, posuere vitae libero.
      </p>

      <div className="mx-auto w-full max-w-[940px] space-y-14">
        {historyMilestones.map((item) => (
          <section key={item.id}>
            <h2 className="mb-4 font-display text-xl font-extrabold uppercase tracking-wide text-sacim-blue-dark">
              {item.yearLabel}
            </h2>

            <div
              className={`flex flex-col gap-10 md:items-center ${
                item.imageOnLeft ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              <p className="flex-1 text-justify text-base leading-relaxed text-black">
                {item.description}
              </p>

              <div className="h-60 w-full shrink-0 overflow-hidden bg-neutral-300 md:w-[46%]">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 text-center">
        <Link
          className="inline-flex items-center gap-1.5 text-sm font-bold text-sacim-blue-dark hover:underline"
          to="/institutional"
        >
          ← Voltar para institucional
        </Link>
      </div>
    </main>
  );
}

export default HistoryPage;