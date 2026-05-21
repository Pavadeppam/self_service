"use client";

import React from "react";
import { 
  ArrowRight, 
  Search, 
  Upload, 
  Keyboard, 
  Clock, 
  ChevronRight,
  Sparkles
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useAppStore } from "@/store/useAppStore";
import { BusinessModel } from "@/types";

export function LandingPage() {
  const { businessContext, setBusinessContext, setScreen } = useAppStore();

  const configMethods = [
    {
      title: "Browse Retailer Attributes",
      description: "Select attributes directly from retailer catalog.",
      icon: <Search className="h-8 w-8 text-blue-500" />,
      action: "Start Selection",
      onClick: () => setScreen('workspace')
    },
    {
      title: "Upload Partner CSV",
      description: "Upload partner product attribute template.",
      icon: <Upload className="h-8 w-8 text-purple-500" />,
      action: "Upload CSV",
      onClick: () => setScreen('workspace')
    },
    {
      title: "Manual Entry",
      description: "Manually define partner attribute requirements.",
      icon: <Keyboard className="h-8 w-8 text-green-500" />,
      action: "Open Form",
      onClick: () => setScreen('workspace')
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 pb-12">
        {/* Hero Section */}
        <section className="bg-white border-b px-4 py-16 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Onboarding</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              AI-Assisted Product Attribute Configuration
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-xl text-muted-foreground">
              Configure partner-specific product feeds in minutes using self-service onboarding.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 -mt-8 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Business Context Card */}
            <Card className="shadow-xl border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle className="text-lg">Business Context</CardTitle>
                <CardDescription>
                  Define the context for your product feed to receive better AI suggestions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business Model</label>
                    <Select 
                      value={businessContext.model ? businessContext.model : undefined} 
                      onValueChange={(v) => setBusinessContext({ model: v as BusinessModel })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Franchise">Franchise</SelectItem>
                        <SelectItem value="Wholesale">Wholesale</SelectItem>
                        <SelectItem value="Marketplace Consignment">Marketplace Consignment</SelectItem>
                        <SelectItem value="Marketplace Wholesale">Marketplace Wholesale</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Department</label>
                    <Select 
                      value={businessContext.department ? businessContext.department : undefined} 
                      onValueChange={(v) => setBusinessContext({ department: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Apparel">Apparel</SelectItem>
                        <SelectItem value="Footwear">Footwear</SelectItem>
                        <SelectItem value="Accessories">Accessories</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <Select 
                      value={businessContext.category ? businessContext.category : undefined} 
                      onValueChange={(v) => setBusinessContext({ category: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Menswear">Menswear</SelectItem>
                        <SelectItem value="Womenswear">Womenswear</SelectItem>
                        <SelectItem value="Kids">Kids</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Season</label>
                    <Select 
                      value={businessContext.season ? businessContext.season : undefined} 
                      onValueChange={(v) => setBusinessContext({ season: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select season" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Spring/Summer 2026">Spring/Summer 2026</SelectItem>
                        <SelectItem value="Autumn/Winter 2026">Autumn/Winter 2026</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Region</label>
                    <Select 
                      value={businessContext.region ? businessContext.region : undefined} 
                      onValueChange={(v) => setBusinessContext({ region: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe">Europe</SelectItem>
                        <SelectItem value="North America">North America</SelectItem>
                        <SelectItem value="APAC">APAC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Channel / Marketplace</label>
                    <Select 
                      value={businessContext.channel ? businessContext.channel : undefined} 
                      onValueChange={(v) => setBusinessContext({ channel: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select channel" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Amazon UK">Amazon UK</SelectItem>
                        <SelectItem value="Zalando">Zalando</SelectItem>
                        <SelectItem value="Farfetch">Farfetch</SelectItem>
                        <SelectItem value="ASOS">ASOS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-16 space-y-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900">Choose Configuration Method</h2>
                <p className="text-muted-foreground">Select how you want to define your product attributes.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {configMethods.map((method, index) => (
                  <Card 
                    key={index} 
                    className="group hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary/50 relative overflow-hidden"
                    onClick={method.onClick}
                  >
                    <CardHeader className="text-center pb-2">
                      <div className="mx-auto mb-4 p-3 rounded-xl bg-slate-50 group-hover:bg-blue-50 transition-colors">
                        {method.icon}
                      </div>
                      <CardTitle className="text-lg">{method.title}</CardTitle>
                      <CardDescription>{method.description}</CardDescription>
                    </CardHeader>
                    <CardFooter className="pt-4">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                        {method.action}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Drafts Section */}
            <div className="mt-16 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  Recent Draft Configurations
                </h3>
                <Button variant="link" className="text-primary">View all</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Amazon UK Q3 2026", model: "Marketplace Consignment", updated: "2 hours ago", progress: 65 },
                  { title: "Zalando EU Winter", model: "Wholesale", updated: "Yesterday", progress: 30 }
                ].map((draft, i) => (
                  <Card key={i} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-semibold text-gray-900">{draft.title}</p>
                        <p className="text-xs text-muted-foreground">{draft.model} • Updated {draft.updated}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                          <p className="text-xs font-medium">{draft.progress}% complete</p>
                          <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: `${draft.progress}%` }} />
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
