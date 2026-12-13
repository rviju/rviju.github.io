function RupeeField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="w-full flex items-center flex-row mt-5">
      <span className="">₹</span>
      <input
        className="w-full border-0 border-b-2 border-green-500 bg-transparent text-base focus:border-green-600 focus:ring-0 sm:text-lg"
        type="number"
        autoComplete="off"
        autoCorrect="off"
        aria-label={label}
        placeholder="Type here..."
        value={value}
        onChange={(ev) => onChange(ev.target.value)}
        style={{ WebkitTapHighlightColor: 'transparent', outline: 'none' }}
      ></input>
    </div>
  );
}

export { RupeeField };
