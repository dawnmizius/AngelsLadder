import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Trash2, RefreshCw, Phone, Mail, MapPin, MessageSquare, LogOut, StickyNote, Check, X, Search } from "lucide-react";
import {
  useListQuotes,
  useDeleteQuote,
  useUpdateQuoteStatus,
  getListQuotesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

const ADMIN_PASSWORD = "angelsladder2024";

type QuoteStatus = "new" | "contacted" | "completed";

const STATUS_CONFIG: Record<QuoteStatus, { label: string; classes: string; dot: string }> = {
  new: {
    label: "New",
    classes: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    dot: "bg-blue-400",
  },
  contacted: {
    label: "Contacted",
    classes: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    dot: "bg-amber-400",
  },
  completed: {
    label: "Completed",
    classes: "bg-green-500/10 text-green-400 border-green-500/30",
    dot: "bg-green-400",
  },
};

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onLogin();
    } else {
      setError(true);
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0b09] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm"
      >
        <div className="flex flex-col items-center mb-10">
          <img src="/assets/logo-circle-nobg.png" alt="Angels Ladder" className="w-16 h-16 mb-4" />
          <h1 className="text-2xl font-serif font-bold text-white tracking-widest uppercase">Admin</h1>
          <p className="text-muted-foreground text-sm mt-1 tracking-wide">Angels Ladder</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="Enter password"
              data-testid="input-admin-password"
              className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
            />
            {error && <p className="text-red-400 text-sm mt-2 text-center">Incorrect password</p>}
          </div>
          <button
            type="submit"
            data-testid="button-admin-login"
            className="w-full h-12 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm rounded-sm hover:bg-primary/90 transition-colors"
          >
            Sign In
          </button>
        </form>
      </motion.div>
    </div>
  );
}

function serviceLabel(service: string) {
  const map: Record<string, string> = { residential: "Residential", commercial: "Commercial", highrise: "High Rise" };
  return map[service] ?? service;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-NZ", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

function NotesEditor({
  quoteId,
  initialNotes,
  onSave,
  isPending,
}: {
  quoteId: number;
  initialNotes: string | null;
  onSave: (id: number, notes: string) => void;
  isPending: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(initialNotes ?? "");

  const handleSave = () => {
    onSave(quoteId, draft);
    setEditing(false);
  };

  const handleCancel = () => {
    setDraft(initialNotes ?? "");
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="mt-3 pt-3 border-t border-white/5 space-y-2">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add notes about this customer..."
          data-testid={`textarea-notes-${quoteId}`}
          rows={3}
          className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-sm text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors resize-none"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={isPending}
            data-testid={`button-save-notes-${quoteId}`}
            className="flex items-center gap-1.5 text-xs text-green-400 border border-green-500/30 hover:bg-green-500/10 rounded-sm px-2.5 py-1.5 transition-colors disabled:opacity-50"
          >
            <Check className="w-3 h-3" /> Save
          </button>
          <button
            onClick={handleCancel}
            data-testid={`button-cancel-notes-${quoteId}`}
            className="flex items-center gap-1.5 text-xs text-muted-foreground border border-white/10 hover:border-white/30 rounded-sm px-2.5 py-1.5 transition-colors"
          >
            <X className="w-3 h-3" /> Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 pt-3 border-t border-white/5">
      {initialNotes ? (
        <button
          onClick={() => setEditing(true)}
          data-testid={`button-edit-notes-${quoteId}`}
          className="w-full text-left group/notes"
        >
          <div className="flex items-start gap-2 text-sm text-amber-200/70 hover:text-amber-200 transition-colors">
            <StickyNote className="w-3.5 h-3.5 shrink-0 mt-0.5 text-primary/50" />
            <span className="italic leading-relaxed">{initialNotes}</span>
          </div>
        </button>
      ) : (
        <button
          onClick={() => setEditing(true)}
          data-testid={`button-add-notes-${quoteId}`}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <StickyNote className="w-3.5 h-3.5" />
          Add a note
        </button>
      )}
    </div>
  );
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;
  return <AdminDashboard onLogout={() => setAuthed(false)} />;
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const queryClient = useQueryClient();
  const { data: quotes, isLoading, refetch } = useListQuotes();
  const deleteMutation = useDeleteQuote();
  const updateMutation = useUpdateQuoteStatus();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<QuoteStatus | "all">("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "name-asc" | "name-desc">("newest");

  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListQuotesQueryKey() });

  const handleDelete = (id: number) => {
    if (!confirm("Remove this quote request?")) return;
    deleteMutation.mutate({ id }, { onSuccess: invalidate });
  };

  const handleStatus = (id: number, status: QuoteStatus) => {
    updateMutation.mutate({ id, data: { status } }, { onSuccess: invalidate });
  };

  const handleNotes = (id: number, notes: string) => {
    updateMutation.mutate({ id, data: { notes } }, { onSuccess: invalidate });
  };

  const counts = {
    new: quotes?.filter(q => q.status === "new").length ?? 0,
    contacted: quotes?.filter(q => q.status === "contacted").length ?? 0,
    completed: quotes?.filter(q => q.status === "completed").length ?? 0,
  };

  const filtered = useMemo(() => {
    if (!quotes) return [];
    const q = search.toLowerCase();
    const results = quotes.filter(quote => {
      const matchesSearch = !q ||
        quote.name.toLowerCase().includes(q) ||
        quote.phone.toLowerCase().includes(q) ||
        quote.email.toLowerCase().includes(q) ||
        quote.address.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "all" || quote.status === statusFilter;
      const matchesService = serviceFilter === "all" || quote.service === serviceFilter;
      return matchesSearch && matchesStatus && matchesService;
    });
    return [...results].sort((a, b) => {
      if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      return 0;
    });
  }, [quotes, search, statusFilter, serviceFilter, sortBy]);

  const hasActiveFilters = search || statusFilter !== "all" || serviceFilter !== "all";

  return (
    <div className="min-h-screen bg-[#0d0b09] text-foreground">
      <header className="sticky top-0 z-10 bg-[#0d0b09]/90 backdrop-blur border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/logo-circle-nobg.png" alt="Angels Ladder" className="w-8 h-8" />
            <span className="font-serif font-bold text-white tracking-widest uppercase text-sm">Quote Requests</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refetch()}
              data-testid="button-refresh-quotes"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={onLogout}
              data-testid="button-logout"
              className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors text-sm"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-10">
        {/* Stats bar */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {(["new", "contacted", "completed"] as QuoteStatus[]).map((s) => {
            const cfg = STATUS_CONFIG[s];
            return (
              <div key={s} className={`flex items-center gap-2.5 border rounded-sm px-4 py-2.5 ${cfg.classes}`}>
                <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                <span className="text-2xl font-serif font-bold">{counts[s]}</span>
                <span className="text-xs uppercase tracking-wider opacity-80">{cfg.label}</span>
              </div>
            );
          })}
        </div>

        {/* Search & filter bar */}
        <div className="mb-8 space-y-3">
          {/* Search input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, phone, email or address..."
              data-testid="input-search-quotes"
              className="w-full h-11 pl-10 pr-4 bg-white/5 border border-white/10 rounded-sm text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {/* Status filter */}
            <div className="flex items-center gap-1.5">
              {(["all", "new", "contacted", "completed"] as const).map(s => {
                const active = statusFilter === s;
                const cfg = s !== "all" ? STATUS_CONFIG[s] : null;
                return (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    data-testid={`filter-status-${s}`}
                    className={`text-xs px-3 py-1.5 rounded-sm border transition-colors uppercase tracking-wider font-medium ${
                      active
                        ? cfg ? cfg.classes : "bg-white/10 text-white border-white/30"
                        : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {s === "all" ? "All Status" : STATUS_CONFIG[s].label}
                  </button>
                );
              })}
            </div>

            <div className="w-px bg-white/10 self-stretch mx-1" />

            {/* Service filter */}
            <div className="flex items-center gap-1.5">
              {(["all", "residential", "commercial"] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setServiceFilter(s)}
                  data-testid={`filter-service-${s}`}
                  className={`text-xs px-3 py-1.5 rounded-sm border transition-colors uppercase tracking-wider font-medium ${
                    serviceFilter === s
                      ? "bg-primary/10 text-primary border-primary/30"
                      : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-white"
                  }`}
                >
                  {s === "all" ? "All Services" : serviceLabel(s)}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <>
                <div className="w-px bg-white/10 self-stretch mx-1" />
                <button
                  onClick={() => { setSearch(""); setStatusFilter("all"); setServiceFilter("all"); }}
                  data-testid="button-clear-filters"
                  className="text-xs px-3 py-1.5 text-muted-foreground hover:text-white transition-colors"
                >
                  Clear all
                </button>
              </>
            )}
          </div>

          {/* Sort + results row */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Sort:</span>
              <div className="flex gap-1.5">
                {(
                  [
                    { value: "newest", label: "Newest" },
                    { value: "oldest", label: "Oldest" },
                    { value: "name-asc", label: "A → Z" },
                    { value: "name-desc", label: "Z → A" },
                  ] as const
                ).map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setSortBy(opt.value)}
                    data-testid={`sort-${opt.value}`}
                    className={`text-xs px-2.5 py-1 rounded-sm border transition-colors ${
                      sortBy === opt.value
                        ? "bg-white/10 text-white border-white/30"
                        : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {hasActiveFilters && !isLoading && (
              <p className="text-xs text-muted-foreground shrink-0">
                {filtered.length} of {quotes?.length ?? 0} shown
              </p>
            )}
          </div>
        </div>

        {isLoading && <div className="text-center py-24 text-muted-foreground">Loading...</div>}

        {!isLoading && quotes?.length === 0 && (
          <div className="text-center py-24 space-y-3">
            <p className="text-4xl font-serif text-white/10">No quotes yet</p>
            <p className="text-muted-foreground">Quote requests will appear here once customers submit the form.</p>
          </div>
        )}

        {!isLoading && quotes && quotes.length > 0 && filtered.length === 0 && (
          <div className="text-center py-24 space-y-3">
            <p className="text-2xl font-serif text-white/20">No matches</p>
            <p className="text-muted-foreground text-sm">Try adjusting your search or filters.</p>
            <button
              onClick={() => { setSearch(""); setStatusFilter("all"); setServiceFilter("all"); }}
              className="text-xs text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {!isLoading && filtered.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((quote, i) => {
              const status = (quote.status ?? "new") as QuoteStatus;
              const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.new;
              return (
                <motion.div
                  key={quote.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  data-testid={`card-quote-${quote.id}`}
                  className="bg-white/5 border border-white/10 rounded-sm p-6 hover:border-white/20 transition-colors relative group flex flex-col"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary border border-primary/30 px-2 py-1 rounded-sm">
                      {serviceLabel(quote.service)}
                    </span>
                    <button
                      onClick={() => handleDelete(quote.id)}
                      data-testid={`button-delete-quote-${quote.id}`}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-white mb-4">{quote.name}</h3>

                  <div className="space-y-2.5 text-sm flex-1">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-3.5 h-3.5 text-primary/60 shrink-0" />
                      <a href={`tel:${quote.phone}`} className="hover:text-primary transition-colors">{quote.phone}</a>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-3.5 h-3.5 text-primary/60 shrink-0" />
                      <a href={`mailto:${quote.email}`} className="hover:text-primary transition-colors break-all">{quote.email}</a>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 text-primary/60 shrink-0 mt-0.5" />
                      <span>{quote.address}</span>
                    </div>
                    {quote.message && (
                      <div className="flex items-start gap-2 text-muted-foreground pt-2 border-t border-white/5">
                        <MessageSquare className="w-3.5 h-3.5 text-primary/60 shrink-0 mt-0.5" />
                        <span className="italic">{quote.message}</span>
                      </div>
                    )}
                  </div>

                  {/* Notes editor */}
                  <NotesEditor
                    quoteId={quote.id}
                    initialNotes={quote.notes ?? null}
                    onSave={handleNotes}
                    isPending={updateMutation.isPending}
                  />

                  {/* Status section */}
                  <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                    <div className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider border rounded-sm px-2.5 py-1 ${cfg.classes}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                      {cfg.label}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {(["new", "contacted", "completed"] as QuoteStatus[])
                        .filter(s => s !== status)
                        .map(s => (
                          <button
                            key={s}
                            onClick={() => handleStatus(quote.id, s)}
                            data-testid={`button-status-${s}-${quote.id}`}
                            disabled={updateMutation.isPending}
                            className="text-xs text-muted-foreground border border-white/10 hover:border-white/30 hover:text-white transition-colors rounded-sm px-2.5 py-1 disabled:opacity-50"
                          >
                            Mark {STATUS_CONFIG[s].label}
                          </button>
                        ))}
                    </div>
                  </div>

                  <p className="text-xs text-white/20 mt-3">{formatDate(quote.createdAt)}</p>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
