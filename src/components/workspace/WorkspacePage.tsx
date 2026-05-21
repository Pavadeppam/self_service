"use client";

import React, { useState } from "react";
import { 
  Search, 
  ChevronDown, 
  ChevronRight, 
  Filter, 
  Download, 
  Sparkles,
  Info,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  ArrowRight,
  UploadCloud,
  FileText,
  ArrowUpDown
} from "lucide-react";
import { 
  flexRender, 
  getCoreRowModel, 
  useReactTable, 
  getSortedRowModel, 
  SortingState,
  getPaginationRowModel,
  getExpandedRowModel,
} from "@tanstack/react-table";

import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";

import { useAppStore } from "@/store/useAppStore";
import { RETAILER_ATTRIBUTES, CATEGORIES, RECOMMENDATIONS } from "@/data/mock";
import { Mapping } from "@/types";
import { cn } from "@/lib/utils";

export function WorkspacePage() {
  const { mappings, acceptMapping, rejectMapping, setScreen } = useAppStore();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expanded, setExpanded] = useState({});

  const columns = [
    {
      accessorKey: "partnerAttribute",
      header: "Partner Attribute",
      cell: ({ row }: any) => (
        <div className="font-medium text-gray-900">{row.getValue("partnerAttribute")}</div>
      ),
    },
    {
      accessorKey: "sampleValue",
      header: "Sample Value",
      cell: ({ row }: any) => (
        <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
          {row.getValue("sampleValue")}
        </code>
      ),
    },
    {
      accessorKey: "suggestedInternalAttribute",
      header: "AI Suggested Internal Attribute",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            {row.getValue("suggestedInternalAttribute")}
          </Badge>
          <Sparkles className="h-3 w-3 text-blue-500" />
        </div>
      ),
    },
    {
      accessorKey: "confidence",
      header: "Confidence",
      cell: ({ row }: any) => {
        const confidence = row.getValue("confidence") as string;
        const color = 
          confidence === "High" ? "bg-green-100 text-green-700 border-green-200" :
          confidence === "Medium" ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
          "bg-red-100 text-red-700 border-red-200";
        return (
          <Badge className={cn("font-semibold", color)}>
            {confidence}
          </Badge>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => {
        const status = row.getValue("status") as string;
        return (
          <div className="flex items-center gap-2">
            {status === "Accepted" ? (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            ) : status === "Needs Review" ? (
              <AlertCircle className="h-4 w-4 text-amber-500" />
            ) : (
              <div className="h-2 w-2 rounded-full bg-slate-300" />
            )}
            <span className="text-sm text-slate-600">{status}</span>
          </div>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-green-600 hover:text-green-700 hover:bg-green-50"
            onClick={() => acceptMapping(row.original.id)}
          >
            Accept
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-slate-400"
            onClick={() => row.toggleExpanded()}
          >
            {row.getIsExpanded() ? "Less" : "Edit"}
          </Button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: mappings,
    columns,
    state: { sorting, expanded },
    onSortingChange: setSorting,
    onExpandedChange: setExpanded,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => true,
  });

  return (
    <div className="flex flex-col h-[calc(100-64px)] overflow-hidden bg-slate-50/50">
      {/* Sub-header */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-sm font-semibold text-slate-900">Workspace: Amazon UK Apparel Configuration</h2>
          <Badge variant="secondary" className="bg-slate-100">Draft v1.2</Badge>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" /> Export
          </Button>
          <Button size="sm" className="gap-2" onClick={() => setScreen('review')}>
            Review & Finish <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Attribute Catalog */}
        <aside className="w-72 border-r bg-white flex flex-col shrink-0 overflow-hidden">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search retailer attributes..." className="pl-9 bg-slate-50 border-none h-9" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <Accordion multiple defaultValue={["Core Attributes"]} className="w-full">
              {CATEGORIES.map((cat) => (
                <AccordionItem key={cat} value={cat} className="border-none">
                  <AccordionTrigger className="px-3 py-2 hover:bg-slate-50 rounded-md text-xs font-semibold uppercase tracking-wider text-slate-500 no-underline hover:no-underline">
                    {cat}
                  </AccordionTrigger>
                  <AccordionContent className="pt-1 px-1">
                    <div className="space-y-1">
                      {RETAILER_ATTRIBUTES.filter(a => a.category === cat).map((attr) => (
                        <div key={attr.id} className="group flex items-center justify-between px-3 py-2 rounded-md hover:bg-blue-50 cursor-pointer transition-colors">
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">{attr.name}</span>
                            {attr.required && <span className="text-[10px] text-red-500 font-bold uppercase">Required</span>}
                          </div>
                          <ChevronRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-blue-400" />
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </aside>

        {/* Center Panel - Main Workspace */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Attribute Mapping</h3>
                <p className="text-sm text-slate-500">Map your partner fields to our internal product attributes.</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-8">
                  <Filter className="h-3.5 w-3.5 mr-2" /> Filter
                </Button>
                <Button variant="outline" size="sm" className="h-8">
                  <ArrowUpDown className="h-3.5 w-3.5 mr-2" /> Sort
                </Button>
              </div>
            </div>

            <Card className="border-none shadow-sm overflow-hidden">
              <Table>
                <TableHeader className="bg-slate-50/80">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id} className="hover:bg-transparent border-b">
                      {headerGroup.headers.map((header) => (
                        <TableHead key={header.id} className="text-xs font-bold text-slate-600">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {table.getRowModel().rows.map((row) => (
                    <React.Fragment key={row.id}>
                      <TableRow className={cn(
                        "hover:bg-slate-50/50 transition-colors border-b",
                        row.getIsExpanded() && "bg-blue-50/30"
                      )}>
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id} className="py-4">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        ))}
                      </TableRow>
                      {row.getIsExpanded() && (
                        <TableRow className="bg-blue-50/30 hover:bg-blue-50/30">
                          <TableCell colSpan={columns.length} className="p-0">
                            <div className="px-6 py-4 border-b border-blue-100 space-y-4">
                              <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                                    <Sparkles className="h-3 w-3" /> AI Reasoning
                                  </h4>
                                  <p className="text-sm text-slate-700 bg-white p-3 rounded-lg border border-blue-100 shadow-sm italic">
                                    "{row.original.reasoning}"
                                  </p>
                                </div>
                                <div className="space-y-2">
                                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Sample Internal Values</h4>
                                  <div className="flex flex-wrap gap-1.5">
                                    {row.original.sampleInternalValues.map((v, i) => (
                                      <Badge key={i} variant="secondary" className="bg-white border text-[10px]">{v}</Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="flex justify-end gap-2 pt-2">
                                <Button size="sm" variant="ghost" className="text-slate-500">Cancel</Button>
                                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <div className="flex items-center justify-between pt-4 text-sm text-slate-500">
              <p>Showing 6 of 42 attributes</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled>Previous</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </div>
        </main>

        {/* Right Panel - AI Assistant */}
        <aside className="w-80 border-l bg-white flex flex-col shrink-0 overflow-y-auto">
          <div className="p-4 space-y-6">
            <div className="space-y-4">
              <h4 className="text-sm font-bold flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-500" />
                AI Recommendations
              </h4>
              <div className="space-y-3">
                {RECOMMENDATIONS.map((rec) => (
                  <Card key={rec.id} className={cn(
                    "shadow-none border-l-4",
                    rec.type === 'info' ? "border-l-blue-500 bg-blue-50/30" : "border-l-amber-500 bg-amber-50/30"
                  )}>
                    <CardContent className="p-3 space-y-1">
                      <p className="text-sm font-semibold text-slate-900">{rec.title}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{rec.description}</p>
                      <Button variant="link" size="sm" className="p-0 h-auto text-xs font-bold">Apply Suggestion</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <h4 className="text-sm font-bold flex items-center gap-2">
                <Info className="h-4 w-4 text-slate-400" />
                Mapping Stats
              </h4>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span>Overall Completion</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="h-1.5" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-50 p-2 rounded-lg border">
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Auto-Mapped</p>
                    <p className="text-lg font-bold">38</p>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg border">
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Manual</p>
                    <p className="text-lg font-bold">4</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <h4 className="text-sm font-bold flex items-center gap-2">
                <UploadCloud className="h-4 w-4 text-slate-400" />
                Quick Upload
              </h4>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center space-y-3 hover:border-blue-400 hover:bg-blue-50/30 transition-all cursor-pointer">
                <div className="mx-auto w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                  <UploadCloud className="h-5 w-5 text-slate-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Upload CSV Template</p>
                  <p className="text-[10px] text-slate-500">Drag and drop or click to browse</p>
                </div>
              </div>
              <Button variant="outline" className="w-full text-xs gap-2">
                <FileText className="h-3.5 w-3.5" /> Manually Add Attribute
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
