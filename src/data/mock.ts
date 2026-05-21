import { Attribute, Mapping, Recommendation, WorkflowStep } from "@/types";

export const CATEGORIES = [
  "Core Attributes",
  "Pricing Attributes",
  "Selling Attributes",
  "Planning Attributes",
  "Images",
  "Compliance",
  "Supply Chain",
  "Customs",
];

export const RETAILER_ATTRIBUTES: Attribute[] = [
  { id: "1", name: "SKU", category: "Core Attributes", required: true, description: "Stock Keeping Unit" },
  { id: "2", name: "GTIN", category: "Core Attributes", required: true, description: "Global Trade Item Number" },
  { id: "3", name: "Color", category: "Core Attributes", required: true, description: "Primary product color" },
  { id: "4", name: "Material", category: "Core Attributes", required: true, description: "Fabric composition" },
  { id: "5", name: "Sleeve Type", category: "Core Attributes", description: "Length and style of sleeves" },
  { id: "6", name: "Hero Image", category: "Images", required: true, description: "Main product image" },
  { id: "7", name: "Front View Image", category: "Images", description: "Front view of the product" },
  { id: "8", name: "ESG Score", category: "Compliance", description: "Sustainability rating" },
  { id: "9", name: "Country Of Origin", category: "Customs", required: true, description: "Manufacturing country" },
  { id: "10", name: "VAT Classification", category: "Pricing Attributes", required: true, description: "Tax code for the region" },
];

export const MOCKED_MAPPINGS: Mapping[] = [
  {
    id: "m1",
    partnerAttribute: "Shade",
    description: "The primary color of the garment",
    sampleValue: "Midnight Blue",
    suggestedInternalAttribute: "Color",
    confidence: "High",
    status: "Accepted",
    reasoning: "Suggested because similar marketplace partners mapped 'Shade' to 'Color'.",
    similarMappings: ["Color", "Hue", "Tone"],
    sampleInternalValues: ["Blue", "Red", "Green", "Black"],
  },
  {
    id: "m2",
    partnerAttribute: "Cloth Type",
    description: "Material composition of the item",
    sampleValue: "100% Organic Cotton",
    suggestedInternalAttribute: "Material",
    confidence: "High",
    status: "Draft",
    reasoning: "Keyword matching detected 'Cloth' as a synonym for 'Material'.",
    similarMappings: ["Fabric", "Composition"],
    sampleInternalValues: ["Cotton", "Polyester", "Wool"],
  },
  {
    id: "m3",
    partnerAttribute: "Sleeve Style",
    description: "Design of the sleeves",
    sampleValue: "Short Sleeve",
    suggestedInternalAttribute: "Sleeve Type",
    confidence: "Medium",
    status: "Needs Review",
    reasoning: "Semantic similarity between 'Style' and 'Type' in the context of sleeves.",
    similarMappings: ["Sleeve Length", "Arm Style"],
    sampleInternalValues: ["Long", "Short", "Sleeveless"],
  },
  {
    id: "m4",
    partnerAttribute: "Lifestyle Image",
    description: "Product in use or in a real-world setting",
    suggestedInternalAttribute: "Hero Image",
    sampleValue: "https://cdn.partner.com/img123.jpg",
    confidence: "Low",
    status: "Needs Review",
    reasoning: "Ambiguous mapping. 'Lifestyle Image' often maps to 'Hero Image' but could also be a secondary asset.",
    similarMappings: ["Marketing Image", "Banner Image"],
    sampleInternalValues: ["hero_1.jpg", "lifestyle_a.png"],
  },
  {
    id: "m5",
    partnerAttribute: "Tax Code",
    description: "Regional tax identifier",
    sampleValue: "GB-VAT-20",
    suggestedInternalAttribute: "VAT Classification",
    confidence: "High",
    status: "Accepted",
    reasoning: "Direct mapping found in standard UK retail templates.",
    similarMappings: ["Tax ID", "VAT Code"],
    sampleInternalValues: ["T1", "T2", "Zero-Rated"],
  },
  {
    id: "m6",
    partnerAttribute: "Sustainability Rating",
    description: "Internal eco-friendly score",
    sampleValue: "A+",
    suggestedInternalAttribute: "ESG Score",
    confidence: "Medium",
    status: "Draft",
    reasoning: "Mapped based on 'Sustainability' being a core component of ESG metrics.",
    similarMappings: ["Eco Score", "Green Rating"],
    sampleInternalValues: ["85/100", "Gold Standard"],
  },
];

export const RECOMMENDATIONS: Recommendation[] = [
  {
    id: "r1",
    title: "Amazon UK Apparel",
    description: "Recommended mapping set for UK fashion marketplace standard.",
    type: "info",
  },
  {
    id: "r2",
    title: "3 Image Attributes Missing",
    description: "Mandatory images for Zalando marketplace are not yet mapped.",
    type: "warning",
  },
  {
    id: "r3",
    title: "Low Fill Rate",
    description: "Sustainability Rating has < 20% fill rate in your sample data.",
    type: "warning",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { id: "s1", title: "Draft Created", status: "completed", date: "May 14, 2026" },
  { id: "s2", title: "Partner Review", status: "completed", date: "May 15, 2026" },
  { id: "s3", title: "Business Approval Pending", status: "current", date: "May 16, 2026" },
  { id: "s4", title: "Approved", status: "pending" },
  { id: "s5", title: "Configuration Activated", status: "pending" },
];
