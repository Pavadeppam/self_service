"use client";

import React from "react";
import { 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Download, 
  FileText, 
  Send, 
  Save, 
  ChevronRight,
  ShieldCheck,
  LayoutGrid,
  History,
  Info
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useAppStore } from "@/store/useAppStore";
import { WORKFLOW_STEPS } from "@/data/mock";
import { cn } from "@/lib/utils";

export function ReviewPage() {
  const { mappings, setScreen } = useAppStore();

  const summaryStats = [
    { label: "Total Attributes", value: "42", icon: <LayoutGrid className="h-4 w-4" />, color: "text-slate-600" },
    { label: "AI Auto-Mapped", value: "38", icon: <CheckCircle2 className="h-4 w-4" />, color: "text-green-600" },
    { label: "Needs Review", value: "4", icon: <AlertCircle className="h-4 w-4" />, color: "text-amber-600" },
    { label: "Validation Issues", value: "2", icon: <ShieldCheck className="h-4 w-4" />, color: "text-red-600" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50 pb-24">
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
              <span className="cursor-pointer hover:text-primary" onClick={() => setScreen('workspace')}>Workspace</span>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-slate-900">Final Review</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Final Mapping Review & Approval</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => setScreen('workspace')}>Back to Workspace</Button>
            <Button className="bg-blue-600 hover:bg-blue-700">Submit for Approval</Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {summaryStats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="p-4 flex items-center gap-4">
                <div className={cn("p-2 rounded-lg bg-slate-50", stat.color)}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Review Section */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-white border-b">
                <CardTitle className="text-lg">Attribute Mapping Summary</CardTitle>
                <CardDescription>Review all mappings before activating the configuration.</CardDescription>
              </CardHeader>
              <Table>
                <TableHeader className="bg-slate-50/80">
                  <TableRow>
                    <TableHead className="text-xs font-bold text-slate-600">Partner Field</TableHead>
                    <TableHead className="text-xs font-bold text-slate-600">Internal Field</TableHead>
                    <TableHead className="text-xs font-bold text-slate-600">Confidence</TableHead>
                    <TableHead className="text-xs font-bold text-slate-600">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mappings.map((mapping) => (
                    <TableRow key={mapping.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="font-medium text-slate-900">{mapping.partnerAttribute}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {mapping.suggestedInternalAttribute}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "font-semibold",
                          mapping.confidence === "High" ? "bg-green-100 text-green-700 border-green-200" :
                          mapping.confidence === "Medium" ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                          "bg-red-100 text-red-700 border-red-200"
                        )}>
                          {mapping.confidence}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {mapping.status === "Accepted" ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-amber-500" />
                          )}
                          <span className="text-xs text-slate-600">{mapping.status}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <Card className="border-none shadow-sm bg-red-50/50 border border-red-100">
              <CardHeader>
                <CardTitle className="text-lg text-red-800 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5" /> Validation Warnings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-red-100 shadow-sm">
                  <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">Missing Mandatory Attributes</p>
                    <p className="text-xs text-slate-600">Country of Origin and VAT Classification are required for the North America region.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-red-100 shadow-sm">
                  <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">Duplicate Mapping Detected</p>
                    <p className="text-xs text-slate-600">'Shade' and 'Tone' are both mapped to 'Color'. Please review.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Workflow Section */}
          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <History className="h-4 w-4 text-slate-400" /> Workflow Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {WORKFLOW_STEPS.map((step, i) => (
                    <div key={step.id} className="relative pl-8 group">
                      {/* Timeline line */}
                      {i < WORKFLOW_STEPS.length - 1 && (
                        <div className={cn(
                          "absolute left-3 top-6 w-0.5 h-full",
                          step.status === 'completed' ? "bg-blue-500" : "bg-slate-200"
                        )} />
                      )}
                      {/* Timeline dot */}
                      <div className={cn(
                        "absolute left-0 top-0 w-6 h-6 rounded-full flex items-center justify-center border-2 bg-white z-10",
                        step.status === 'completed' ? "border-blue-500 text-blue-500" :
                        step.status === 'current' ? "border-blue-500 bg-blue-50 text-blue-500 animate-pulse" :
                        "border-slate-200 text-slate-300"
                      )}>
                        {step.status === 'completed' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <div className="h-1.5 w-1.5 rounded-full bg-current" />}
                      </div>
                      <div className="space-y-0.5">
                        <p className={cn(
                          "text-sm font-semibold",
                          step.status === 'pending' ? "text-slate-400" : "text-slate-900"
                        )}>{step.title}</p>
                        {step.date && <p className="text-xs text-slate-500">{step.date}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-blue-600 text-white">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/20">
                    <Info className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Pro Tip</p>
                    <p className="text-xs text-blue-100">Exporting to PDF will include the full AI reasoning for each mapping.</p>
                  </div>
                </div>
                <Button variant="secondary" className="w-full text-blue-700 font-bold gap-2">
                  <Download className="h-4 w-4" /> Download Full Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Sticky Footer Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t shadow-[0_-4px_10px_rgba(0,0,0,0.05)] flex items-center z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-slate-500 gap-2">
              <Save className="h-4 w-4" /> Save Draft
            </Button>
            <div className="h-6 w-px bg-slate-200" />
            <Button variant="ghost" className="text-slate-500 gap-2">
              <FileText className="h-4 w-4" /> Export CSV
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-slate-200">Reject Configuration</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 px-8 gap-2">
              <Send className="h-4 w-4" /> Finalize & Activate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
