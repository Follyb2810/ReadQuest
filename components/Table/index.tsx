"use client";

import Image from "next/image";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  ColumnDef,
  PaginationState,
  OnChangeFn,
  RowSelectionState,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useEffect, useState, useRef } from "react";

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  loading?: boolean;
  emptyMessage?: string;
  emptyImage?: string;
  onRowClick?: (row: TData) => void;
  pagination?: PaginationState;
  setPagination?: OnChangeFn<PaginationState>;
  pageCount?: number;
  enableRowSelection?: boolean;
  selectedRows?: TData[];
  onSelectedRowsChange?: (selectedRows: TData[]) => void;
  getRowId?: (row: TData) => string | number;
}

export default function DataTable<TData>({
  data,
  columns,
  loading = false,
  emptyMessage = "No data found.",
  emptyImage = "/assets/no_data.avif",
  onRowClick,
  pagination,
  setPagination,
  pageCount,
  enableRowSelection = false,
  selectedRows: externalSelectedRows,
  onSelectedRowsChange,
  getRowId,
}: DataTableProps<TData>) {
  const [internalRowSelection, setInternalRowSelection] =
    useState<RowSelectionState>({});
  const isUpdatingFromExternal = useRef(false);

  useEffect(() => {
    if (externalSelectedRows && getRowId && !isUpdatingFromExternal.current) {
      isUpdatingFromExternal.current = true;
      const newSelection: RowSelectionState = {};
      externalSelectedRows.forEach((row) => {
        const id = String(getRowId(row));
        newSelection[id] = true;
      });
      setInternalRowSelection(newSelection);
      isUpdatingFromExternal.current = false;
    }
  }, [externalSelectedRows, getRowId]);

  const tableColumns = enableRowSelection
    ? [
        {
          id: "select",
          header: ({ table }) => (
            <Checkbox
              checked={table.getIsAllPageRowsSelected()}
              onCheckedChange={(value) =>
                table.toggleAllPageRowsSelected(!!value)
              }
              aria-label="Select all"
              className="border-mba-100 data-[state=checked]:bg-mba-140 data-[state=checked]:border-mba-bg-mba-140"
            />
          ),
          cell: ({ row }) => (
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label="Select row"
              onClick={(e) => e.stopPropagation()}
              className="border-mba-100 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
          ),
          enableSorting: false,
          enableHiding: false,
        } as ColumnDef<TData>,
        ...columns,
      ]
    : columns;

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: !!setPagination,
    pageCount,
    state: {
      pagination,
      rowSelection: enableRowSelection ? internalRowSelection : undefined,
    },
    onPaginationChange: setPagination,
    onRowSelectionChange: enableRowSelection
      ? setInternalRowSelection
      : undefined,
    enableRowSelection: enableRowSelection,
    getRowId: getRowId ? (row) => String(getRowId(row)) : undefined,
  });

  const currentPage = table.getState().pagination.pageIndex;
  const totalPages = table.getPageCount();

  useEffect(() => {
    if (
      enableRowSelection &&
      onSelectedRowsChange &&
      !isUpdatingFromExternal.current
    ) {
      const selectedRows = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);
      onSelectedRowsChange(selectedRows);
    }
  }, [internalRowSelection, enableRowSelection, onSelectedRowsChange, table]);

  return (
    <div className="rounded-lg border bg-white overflow-hidden">
      <div className="w-full overflow-x-auto">
        <Table className="min-w-[700px]">
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => (
                  <TableHead key={header.id} className="px-4 h-[42px]">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  {tableColumns.map((_, cellIndex) => (
                    <TableCell key={cellIndex} className="px-4 py-4">
                      <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  onClick={() => {
                    if (!enableRowSelection) {
                      onRowClick?.(row.original);
                    }
                  }}
                  className={`${enableRowSelection ? "cursor-default" : "cursor-pointer hover:bg-gray-50"} ${
                    row.getIsSelected() ? "bg-primary/5" : ""
                  }`}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="px-4 py-3">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={tableColumns.length}
                  className="py-12 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-3">
                    <Image
                      src={emptyImage}
                      alt="No data"
                      width={120}
                      height={120}
                      className="opacity-80"
                    />
                    <p className="text-sm text-gray-500">{emptyMessage}</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {setPagination && pagination && !loading && (
          <div className="flex items-center justify-between border-t px-4 py-3">
            <span className="text-sm text-gray-500">
              Page {currentPage + 1} of {totalPages || 1}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setPagination((old) => ({
                    ...old,
                    pageIndex: Math.max(old.pageIndex - 1, 0),
                  }))
                }
                disabled={currentPage === 0}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setPagination((old) => ({
                    ...old,
                    pageIndex: old.pageIndex + 1,
                  }))
                }
                disabled={currentPage + 1 >= totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// "use client";

// import Image from "next/image";
// import {
//   flexRender,
//   getCoreRowModel,
//   getSortedRowModel,
//   useReactTable,
//   ColumnDef,
//   PaginationState,
//   OnChangeFn,
// } from "@tanstack/react-table";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// import { Button } from "@/components/ui/button";

// interface DataTableProps<TData> {
//   data: TData[];
//   columns: ColumnDef<TData>[];

//   loading?: boolean;

//   emptyMessage?: string;
//   emptyImage?: string;

//   onRowClick?: (row: TData) => void;

//   pagination?: PaginationState;
//   setPagination?: OnChangeFn<PaginationState>;
//   pageCount?: number;
// }

// export default function DataTable<TData>({
//   data,
//   columns,
//   loading = false,
//   emptyMessage = "No data found.",
//   emptyImage = "/assets/no_data.avif",
//   onRowClick,
//   pagination,
//   setPagination,
//   pageCount,
// }: DataTableProps<TData>) {
//   const table = useReactTable({
//     data,
//     columns,

//     getCoreRowModel: getCoreRowModel(),
//     getSortedRowModel: getSortedRowModel(),

//     manualPagination: !!setPagination,
//     pageCount,

//     state: {
//       pagination,
//     },

//     onPaginationChange: setPagination,
//   });

//   const currentPage = table.getState().pagination.pageIndex;
//   const totalPages = table.getPageCount();

//   return (
//     <div className="rounded-lg border bg-white overflow-hidden">
//       <div className="w-full overflow-x-auto">
//         <Table className="min-w-[700px]">
//           <TableHeader>
//             {table.getHeaderGroups().map((hg) => (
//               <TableRow key={hg.id}>
//                 {hg.headers.map((header) => (
//                   <TableHead key={header.id} className="px-4 h-[42px]">
//                     {header.isPlaceholder
//                       ? null
//                       : flexRender(
//                           header.column.columnDef.header,
//                           header.getContext(),
//                         )}
//                   </TableHead>
//                 ))}
//               </TableRow>
//             ))}
//           </TableHeader>

//           <TableBody>
//             {loading ? (
//               Array.from({ length: 5 }).map((_, index) => (
//                 <TableRow key={index}>
//                   {columns.map((_, cellIndex) => (
//                     <TableCell key={cellIndex} className="px-4 py-4">
//                       <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             ) : table.getRowModel().rows.length ? (
//               table.getRowModel().rows.map((row) => (
//                 <TableRow
//                   key={row.id}
//                   onClick={() => onRowClick?.(row.original)}
//                   className="cursor-pointer hover:bg-gray-50"
//                 >
//                   {row.getVisibleCells().map((cell) => (
//                     <TableCell key={cell.id} className="px-4 py-3">
//                       {flexRender(
//                         cell.column.columnDef.cell,
//                         cell.getContext(),
//                       )}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell
//                   colSpan={columns.length}
//                   className="py-12 text-center"
//                 >
//                   <div className="flex flex-col items-center justify-center gap-3">
//                     <Image
//                       src={emptyImage}
//                       alt="No data"
//                       width={120}
//                       height={120}
//                       className="opacity-80"
//                     />

//                     <p className="text-sm text-gray-500">{emptyMessage}</p>
//                   </div>
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>

//         {setPagination && pagination && !loading && (
//           <div className="flex items-center justify-between border-t px-4 py-3">
//             <span className="text-sm text-gray-500">
//               Page {currentPage + 1} of {totalPages || 1}
//             </span>

//             <div className="flex gap-2">
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() =>
//                   setPagination((old) => ({
//                     ...old,
//                     pageIndex: Math.max(old.pageIndex - 1, 0),
//                   }))
//                 }
//                 disabled={currentPage === 0}
//               >
//                 Previous
//               </Button>

//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() =>
//                   setPagination((old) => ({
//                     ...old,
//                     pageIndex: old.pageIndex + 1,
//                   }))
//                 }
//                 disabled={currentPage + 1 >= totalPages}
//               >
//                 Next
//               </Button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
