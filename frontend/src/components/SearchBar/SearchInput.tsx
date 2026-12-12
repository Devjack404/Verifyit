interface SearchInputProps {
  value : string;
  onChange : (value : string) => void;
}

export default function SearchInput({ value, onChange, }: SearchInputProps) {
  return (
    <>
      <label htmlFor="url-input" className="sr-only">URL yang ingin dianalisis</label>
      <input
        id="url-input"
        type="text"
        inputMode="url"
        autoComplete="off"
        spellCheck={false}
        value={value}
        placeholder="https://contoh.com"
        onChange={(e) => onChange(e.target.value)}
        className="min-w-0 flex-1 bg-transparent py-2 text-ink outline-none placeholder:text-ink-subtle"
      />
    </>
  );
}
