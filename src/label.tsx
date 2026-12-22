const Label = ({ title, light = true, bg = "bg-neutral-50", text = "text-neutral-700"}: { title: string; light?: boolean, bg?: string, text?: string}) => {
  return (
    <span className={`inline-flex w-fit items-center gap-2 rounded-full border ${bg} border-neutral-200 px-3 py-1.5 text-xs font-medium ${text} shadow-xl`}>
      {light && <span className="size-1.5 rounded-full bg-emerald-400"/>}
      {title}
    </span>
  );
};

export default Label;
