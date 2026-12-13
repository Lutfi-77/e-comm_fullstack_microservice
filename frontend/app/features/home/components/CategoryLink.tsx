interface CategoryLinkProps {
  text: string;
  link: string;
  active?: boolean | null | undefined;
}
function CategoryLink({ text, link, active = false }: CategoryLinkProps) {
  return (
    <div
      className={`active px-5 py-1.5 rounded-xl text-sm ${active ? 'bg-primary text-white' : 'bg-surface'}`}
    >
      {text}
    </div>
  );
}

export default CategoryLink;
