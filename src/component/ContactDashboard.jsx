import { useMemo, useState } from "react";
import Container from "./Container";


function formatDate(value) {
    if (!value) return "N/A";

    return new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(value));
}

export default function ContactDashboard({ records = [] }) {
    const [query, setQuery] = useState("");
    const [selectedId, setSelectedId] = useState("");

    const filteredRecords = useMemo(() => {
        return records.filter((item) =>
            [item.name, item.email, item.comment, item._id]
                .join(" ")
                .toLowerCase()
                .includes(query.toLowerCase())
        );
    }, [records, query]);

    const selectedRecord =
        filteredRecords.find((item) => item._id === selectedId) || filteredRecords[0];

    return (
        <>
            <div className="bg-slate-200">
                <Container>
                    <main className="min-h-screen bg-slate-50 text-slate-950">
                        <section className="lg:pl-0">
                            <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
                                <div className="flex flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between lg:px-8">
                                    <div>
                                        <h1 className="text-2xl font-bold">My Potfolio Dashboard</h1>
                                        <p className="text-sm text-slate-500">
                                            All success message form Potfolio
                                        </p>
                                    </div>

                                    <button className="w-fit rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800">
                                        Shahzahan Siraj
                                    </button>
                                </div>
                            </header>

                            <div className="px-5 py-6 lg:px-8">
                                <section className="grid gap-4 md:grid-cols-3">
                                    <Stat title="Total Clients" value={records.length} />
                                    <Stat
                                        title="Latest Client"
                                        value={records[0] ? formatDate(records[0].createdAt).split(",")[0] : "N/A"}
                                    />
                                    <Stat title="Database Version" value={`v${records[0]?.__v ?? 0}`} />
                                </section>

                                <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
                                    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
                                        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
                                            <div>
                                                <h2 className="font-semibold">All Clients</h2>
                                                <p className="text-sm text-slate-500">
                                                    Search kore client information dekhte parben.
                                                </p>
                                            </div>

                                            <input
                                                value={query}
                                                onChange={(event) => setQuery(event.target.value)}
                                                placeholder="Search name, email, comment"
                                                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-teal-700 focus:bg-white md:w-72"
                                            />
                                        </div>

                                        {/* Desktop / Tablet Table */}
                                        <div className="hidden overflow-x-auto md:block">
                                            <table className="w-full min-w-[780px] text-left text-sm">
                                                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                                    <tr>
                                                        <th className="px-4 py-3">Name</th>
                                                        <th className="px-4 py-3">Email</th>
                                                        <th className="px-4 py-3">Comment</th>
                                                        <th className="px-4 py-3">Created</th>
                                                        <th className="px-4 py-3">Status</th>
                                                    </tr>
                                                </thead>

                                                <tbody className="divide-y divide-slate-200">
                                                    {filteredRecords.length > 0 ? (
                                                        filteredRecords.map((item) => (
                                                            <tr
                                                                key={item._id}
                                                                onClick={() => setSelectedId(item._id)}
                                                                className="cursor-pointer hover:bg-teal-50/50"
                                                            >
                                                                <td className="px-4 py-4 font-semibold">{item.name}</td>
                                                                <td className="px-4 py-4 text-slate-600">{item.email}</td>
                                                                <td className="max-w-[260px] truncate px-4 py-4 text-slate-600">
                                                                    {item.comment}
                                                                </td>
                                                                <td className="px-4 py-4 text-slate-600">
                                                                    {formatDate(item.createdAt)}
                                                                </td>
                                                                <td className="px-4 py-4">
                                                                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                                                        Saved
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="5" className="px-4 py-10 text-center text-slate-500">
                                                                No client found
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* Mobile Card List */}
                                        <div className="divide-y divide-slate-200 md:hidden">
                                            {filteredRecords.length > 0 ? (
                                                filteredRecords.map((item) => (
                                                    <button
                                                        key={item._id}
                                                        onClick={() => setSelectedId(item._id)}
                                                        className="block w-full p-4 text-left hover:bg-teal-50/50"
                                                    >
                                                        <div className="flex items-start justify-between gap-3">
                                                            <div className="min-w-0">
                                                                <h3 className="truncate text-sm font-semibold text-slate-950">
                                                                    {item.name}
                                                                </h3>
                                                                <p className="mt-1 break-words text-xs text-slate-500">
                                                                    {item.email}
                                                                </p>
                                                            </div>

                                                            <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                                                Saved
                                                            </span>
                                                        </div>

                                                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                                                            {item.comment}
                                                        </p>

                                                        <div className="mt-3 grid gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                                                            <div className="flex justify-between gap-3">
                                                                <span className="font-medium text-slate-500">Created</span>
                                                                <span className="text-right">{formatDate(item.createdAt)}</span>
                                                            </div>

                                                            <div className="flex justify-between gap-3">
                                                                <span className="font-medium text-slate-500">ID</span>
                                                                <span className="max-w-[180px] truncate font-mono text-right">
                                                                    {item._id}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </button>
                                                ))
                                            ) : (
                                                <div className="px-4 py-10 text-center text-sm text-slate-500">
                                                    No client found
                                                </div>
                                            )}
                                        </div>
                                    </div>




                                    <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                                        {selectedRecord ? (
                                            <>
                                                <div className="flex items-start justify-between gap-4">
                                                    <div>
                                                        <p className="text-xs font-semibold uppercase text-slate-400">
                                                            Selected Client
                                                        </p>
                                                        <h2 className="mt-1 text-xl font-bold">
                                                            {selectedRecord.name}
                                                        </h2>
                                                    </div>

                                                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                                                        Active
                                                    </span>
                                                </div>

                                                <div className="mt-5 space-y-4">
                                                    <Info label="Email" value={selectedRecord.email} />
                                                    <Info label="Document ID" value={selectedRecord._id} mono />
                                                    <Info
                                                        label="Created At"
                                                        value={formatDate(selectedRecord.createdAt)}
                                                    />
                                                    <Info
                                                        label="Updated At"
                                                        value={formatDate(selectedRecord.updatedAt)}
                                                    />
                                                </div>

                                                <div className="mt-5 rounded-lg bg-slate-50 p-4">
                                                    <p className="text-xs font-semibold uppercase text-slate-400">
                                                        Comment
                                                    </p>
                                                    <p className="mt-2 text-sm leading-6 text-slate-700">
                                                        {selectedRecord.comment}
                                                    </p>
                                                </div>
                                            </>
                                        ) : (
                                            <p className="text-sm text-slate-500">No client selected</p>
                                        )}
                                    </aside>
                                </section>
                            </div>
                        </section>
                    </main>
                </Container>
            </div>
        </>
    );
}

function Stat({ title, value }) {
    return (
        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{title}</p>
            <strong className="mt-3 block text-2xl">{value}</strong>
        </article>
    );
}

function Info({ label, value, mono = false }) {
    return (
        <div>
            <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
            <p
                className={`mt-1 break-words text-sm text-slate-700 ${mono ? "font-mono" : ""
                    }`}
            >
                {value || "N/A"}
            </p>
        </div>
    );
}