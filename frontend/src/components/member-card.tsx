type MemberCardProps = {
  name: string;
  course: string;
  role: string;
  picture?: string;
  featured?: boolean;
};

function MemberCard({ name, course, role, picture, featured = false }: MemberCardProps) {
  return (
    <article
      className={`group flex w-[150px] flex-col items-center border-2 bg-sacim-blue-dark px-3 py-3 text-center text-white transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none ${
        featured ? "border-sacim-yellow" : "border-sacim-blue"
      }`}
    >
      <img
        className="mb-3 aspect-square w-full max-w-[104px] rounded-lg h-auto"
        aria-hidden="true"
        src={picture}
      />
      <h3 className="mb-1 text-sm font-bold leading-tight text-white">{name}</h3>
      <p className="mb-2 text-[10px] text-white/80">{course}</p>
      <p className="mt-auto text-[10px] font-extrabold text-sacim-yellow">{role}</p>
    </article>
  );
}

export default MemberCard;
