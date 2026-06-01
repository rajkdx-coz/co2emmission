import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect, useCallback } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";
import {
  Truck,
  Search,
  ArrowRight,
  CheckCircle2,
  Activity,
  Clock,
  ChevronDown,
  Plus,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Pencil,
  Trash2,
  AlertCircle,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";
import { ShipmentEditDialog } from "@/components/logistics/ShipmentEditDialog";
import {
  fetchManifestRows,
  type ManifestRow,
  type ShipmentStatus,
} from "@/lib/shipment-manifest";
import { shipmentService } from "@/services/shipment";

export const Route = createFileRoute("/logistics")({
  head: () => ({ meta: [{ title: "Logistics Manifest · Carbon.IQ" }] }),
  component: LogisticsManifestPage,
});

function StatusBadge({ status }: { status: ShipmentStatus }) {
  const configs: Record<
    ShipmentStatus,
    { label: string; color: string; icon: typeof CheckCircle2 }
  > = {
    delivered: {
      label: "Verified",
      color: "text-[#16A34A] bg-[#16A34A]/10 border-[#16A34A]/20",
      icon: CheckCircle2,
    },
    "in-transit": {
      label: "Monitoring",
      color: "text-[#2563EB] bg-[#2563EB]/10 border-[#2563EB]/20",
      icon: Activity,
    },
    scheduled: {
      label: "Calculated",
      color: "text-[#D97706] bg-[#D97706]/10 border-[#D97706]/20",
      icon: Clock,
    },
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${config.color}`}
    >
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
}

const fmt = (value: number, decimals: number = 0) =>
  value.toLocaleString(undefined, { maximumFractionDigits: decimals });

function LogisticsManifestPage() {
  const [rowSelection, setRowSelection] = useState({});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [shipments, setShipments] = useState<ManifestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadShipments = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const rows = await fetchManifestRows();
      setShipments(rows);
      if (rows.length === 0) {
        setLoadError("No shipments returned from the API.");
      }
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : "Failed to load shipments",
      );
      setShipments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadShipments();
  }, [loadShipments]);

  const handleEdit = useCallback((row: ManifestRow) => {
    setEditId(row.numericId);
    setEditOpen(true);
  }, []);

  const handleDelete = useCallback(
    async (row: ManifestRow) => {
      if (!confirm(`Delete shipment ${row.id}?`)) return;
      setDeletingId(row.numericId);
      setLoadError(null);
      try {
        await shipmentService.deleteShipment(row.numericId);
        await loadShipments();
      } catch (err) {
        setLoadError(
          err instanceof Error ? err.message : "Failed to delete shipment",
        );
      } finally {
        setDeletingId(null);
      }
    },
    [loadShipments],
  );

  const columns = useMemo<ColumnDef<ManifestRow>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            className="rounded border-slate-300 cursor-pointer"
            checked={table.getIsAllRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            className="rounded border-slate-300 cursor-pointer"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
        size: 40,
      },
      {
        accessorKey: "id",
        header: "Manifest ID",
        cell: ({ getValue }) => (
          <span className="font-mono text-[11px] font-bold text-primary">
            {getValue() as string}
          </span>
        ),
        size: 120,
      },
      {
        accessorKey: "origin",
        header: "Route",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
            {row.original.origin}{" "}
            <ArrowRight className="w-3 h-3 text-slate-300" />{" "}
            {row.original.destination}
          </div>
        ),
        size: 200,
      },
      {
        accessorKey: "mode",
        header: "Mode",
        cell: ({ getValue }) => (
          <span className="text-[9px] font-bold text-slate-500 uppercase">
            {getValue() as string}
          </span>
        ),
        size: 80,
      },
      {
        accessorKey: "distanceKm",
        header: () => <div className="text-right">Dist (km)</div>,
        cell: ({ getValue }) => (
          <div className="text-right font-mono text-[11px] text-slate-500">
            {(getValue() as number).toLocaleString()}
          </div>
        ),
        size: 100,
      },
      {
        accessorKey: "weightTons",
        header: () => <div className="text-right">Weight (t)</div>,
        cell: ({ getValue }) => (
          <div className="text-right font-mono text-[11px] text-slate-500">
            {(getValue() as number).toFixed(1)}
          </div>
        ),
        size: 100,
      },
      {
        accessorKey: "co2Kg",
        header: () => <div className="text-right">CO2e (kg)</div>,
        cell: ({ getValue }) => (
          <div className="text-right font-mono text-[11px] font-bold text-slate-900">
            {fmt(getValue() as number, 0)}
          </div>
        ),
        size: 100,
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => (
          <StatusBadge status={getValue() as ShipmentStatus} />
        ),
        size: 120,
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: ({ row }) => (
          <div className="text-right flex items-center justify-end gap-1">
            <button
              type="button"
              title="Edit"
              onClick={() => handleEdit(row.original)}
              className="p-1.5 text-slate-400 hover:text-primary rounded hover:bg-slate-100"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Delete"
              disabled={deletingId === row.original.numericId}
              onClick={() => void handleDelete(row.original)}
              className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 disabled:opacity-50"
            >
              {deletingId === row.original.numericId ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
            </button>
          </div>
        ),
        size: 100,
      },
    ],
    [handleEdit, handleDelete, deletingId],
  );

  const table = useReactTable({
    data: shipments,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      rowSelection,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: (row) => String(row.numericId),
    initialState: {
      pagination: { pageSize: 10 },
    },
  });

  const handleVerifyAll = () => {
    const selectedRows = table.getSelectedRowModel().rows;
    if (selectedRows.length === 0) return;

    setVerifying(true);
    const selectedIds = selectedRows.map((row) => row.original.numericId);

    setShipments((prev) =>
      prev.map((shipment) =>
        selectedIds.includes(shipment.numericId)
          ? { ...shipment, status: "delivered" as ShipmentStatus }
          : shipment,
      ),
    );

    setTimeout(() => {
      setVerifying(false);
      setRowSelection({});
    }, 400);
  };

  const selectedCount = Object.keys(rowSelection).length;
  const totalCO2 = shipments.reduce((sum, s) => sum + s.co2Kg, 0);
  const pendingAudit = shipments.filter((s) => s.status === "scheduled").length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        title="Logistics Manifest"
        subtitle="Operational ledger of shipments from the shipment booking API"
        actions={
          <div className="flex gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => void loadShipments()}
              disabled={loading}
              className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              to="/new-shipment"
              className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" /> Add Shipment
            </Link>
            <button
              disabled={selectedCount === 0 || verifying}
              onClick={handleVerifyAll}
              className={`btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider ${verifying ? "opacity-50" : ""}`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />{" "}
              {verifying ? "Verifying..." : "Verify Selected"}
            </button>
          </div>
        }
      />

      {loadError && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-md text-sm border ${
            shipments.length === 0
              ? "bg-amber-50 border-amber-200 text-amber-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          {loadError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Live Manifests"
          value={shipments.length}
          icon={<Truck className="w-4 h-4" />}
          accent="primary"
        />
        <StatCard
          label="Total GLEC Intensity"
          value={totalCO2.toLocaleString()}
          unit="kg"
          accent="primary"
          icon={<Activity className="w-4 h-4" />}
        />
        <StatCard
          label="Pending Audit"
          value={pendingAudit}
          accent="warning"
          icon={<Clock className="w-4 h-4" />}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between flex-wrap gap-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search manifest ID, route, mode..."
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded text-[11px] w-80 focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
            />
          </div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Selected: <span className="text-primary">{selectedCount}</span>
          </div>
        </div>

        {loading && shipments.length === 0 ? (
          <div className="flex justify-center py-16">
            <RefreshCw className="w-8 h-8 animate-spin text-slate-300" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr
                      key={headerGroup.id}
                      className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200"
                    >
                      {headerGroup.headers.map((header) => (
                        <th
                          key={header.id}
                          className="px-4 py-3"
                          style={{ width: header.getSize() }}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <div
                            className={
                              header.column.getCanSort()
                                ? "cursor-pointer select-none flex items-center gap-1"
                                : ""
                            }
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                            {{
                              asc: (
                                <ChevronDown className="w-3 h-3 rotate-180" />
                              ),
                              desc: <ChevronDown className="w-3 h-3" />,
                            }[header.column.getIsSorted() as string] ?? null}
                          </div>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {table.getRowModel().rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={columns.length}
                        className="px-4 py-12 text-center text-sm text-slate-400"
                      >
                        No shipments to display.
                      </td>
                    </tr>
                  ) : (
                    table.getRowModel().rows.map((row) => (
                      <tr
                        key={row.id}
                        className={`hover:bg-slate-50 transition-colors ${row.getIsSelected() ? "bg-primary/5" : ""}`}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="px-4 py-4">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  Rows per page:
                </span>
                <select
                  value={table.getState().pagination.pageSize}
                  onChange={(e) => table.setPageSize(Number(e.target.value))}
                  className="px-2 py-1 bg-white border border-slate-200 rounded text-[11px]"
                >
                  {[5, 10, 20, 30, 50].map((pageSize) => (
                    <option key={pageSize} value={pageSize}>
                      {pageSize}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-slate-600">
                  Page {table.getState().pagination.pageIndex + 1} of{" "}
                  {table.getPageCount() || 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                    className="p-1 rounded border border-slate-200 bg-white disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                    className="p-1 rounded border border-slate-200 bg-white disabled:opacity-50"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <ShipmentEditDialog
        shipmentId={editId}
        open={editOpen}
        onOpenChange={setEditOpen}
        onSaved={() => void loadShipments()}
      />
    </div>
  );
}
