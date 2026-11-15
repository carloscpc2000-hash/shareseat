export function SearchForm({
  defaultOrigin = "",
  defaultDestination = "",
  defaultDate = "",
}: {
  defaultOrigin?: string;
  defaultDestination?: string;
  defaultDate?: string;
}) {
  return (
    <form
      action="/search"
      className="grid gap-3 rounded-xl border border-border-subtle bg-white p-4 sm:grid-cols-4"
    >
      <label className="flex flex-col text-sm">
        <span className="mb-1 font-medium text-foreground/70">From</span>
        <input
          name="origin"
          defaultValue={defaultOrigin}
          placeholder="e.g. Cork"
          className="rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>
      <label className="flex flex-col text-sm">
        <span className="mb-1 font-medium text-foreground/70">To</span>
        <input
          name="destination"
          defaultValue={defaultDestination}
          placeholder="e.g. Dublin"
          className="rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>
      <label className="flex flex-col text-sm">
        <span className="mb-1 font-medium text-foreground/70">Date</span>
        <input
          name="date"
          type="date"
          defaultValue={defaultDate}
          className="rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>
      <div className="flex items-end">
        <button
          type="submit"
          className="w-full rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Search
        </button>
      </div>
    </form>
  );
}
