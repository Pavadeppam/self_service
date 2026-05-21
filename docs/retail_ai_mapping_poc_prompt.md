
# Enterprise AI-Assisted Retail Product Attribute Mapping POC Prompt

Build a complete enterprise-grade AI-assisted retail product attribute mapping POC platform using the following exact technology stack.

========================================================
FRONTEND TECHNOLOGY STACK
========================================================

Frontend Framework:
- Next.js latest App Router
- TypeScript

UI / Styling:
- Tailwind CSS
- shadcn/ui
- Lucide React Icons
- Framer Motion (subtle animations only)

Data Grid:
- TanStack React Table

Frontend State Management:
- Zustand

========================================================
BACKEND / AI TECHNOLOGY STACK
========================================================

API Layer:
- FastAPI
- Uvicorn

AI / NLP:
- sentence-transformers
- transformers
- torch

Vector Database:
- ChromaDB

Image AI:
- CLIP
- torchvision
- OpenCV
- Pillow

Similarity Engine:
- scikit-learn
- scipy
- numpy

Rules Engine:
- business-rules

Configuration:
- python-dotenv

========================================================
PROJECT PURPOSE
========================================================

This platform is for a global fashion retailer supporting:
- Franchise
- Wholesale
- Marketplace Consignment
- Marketplace Wholesale

The platform solves partner product onboarding problems where:
- partners use different attribute names
- product attribute mapping is manual
- onboarding takes weeks
- image requirements vary
- compliance attributes vary

The goal is to create a self-service AI-assisted onboarding experience.

========================================================
POC OBJECTIVES
========================================================

The POC must demonstrate:

1. Partner self-service onboarding
2. AI semantic attribute mapping
3. Image attribute understanding
4. Similarity scoring
5. Rule-based validation
6. Human approval workflow
7. Learning feedback loop
8. Explainable AI
9. Vector-based semantic retrieval

NO enterprise authentication required.
NO production infrastructure required.
NO Kubernetes required.
NO cloud deployment required.
NO GPU required.

Use lightweight CPU-friendly implementation.

========================================================
HIGH LEVEL ARCHITECTURE
========================================================

Frontend:
Next.js + Zustand + shadcn

Backend:
FastAPI

AI Flow:
Input
→ SLM Embedding
→ Vector DB Retrieval
→ Similarity Decision
→ Rule Validation
→ Human Review
→ Learning Loop

========================================================
TEXT SLM REQUIREMENT
========================================================

Use sentence-transformers as Text SLM.

Recommended model:
all-MiniLM-L6-v2

Responsibilities:
- semantic understanding
- text embeddings
- attribute similarity
- contextual matching

Examples:
"Shade" ≈ "Color"
"Fabric Material" ≈ "Garment Composition"

========================================================
IMAGE SLM REQUIREMENT
========================================================

Use CLIP for image understanding.

Responsibilities:
- image role detection
- hero image detection
- swatch detection
- front/back image detection
- image semantic matching

========================================================
VECTOR DATABASE REQUIREMENT
========================================================

Use ChromaDB.

Purpose:
- semantic knowledge memory
- embedding storage
- historical mapping reuse
- semantic retrieval
- learning loop memory

========================================================
RULE ENGINE REQUIREMENT
========================================================

Use business-rules library.

Responsibilities:
- mandatory field validation
- dependency validation
- customs validation
- marketplace compliance validation
- override weak AI matches

========================================================
APPLICATION SCREENS
========================================================

Implement ONLY 3 screens.

1. Landing Page
2. AI Mapping Workspace
3. Final Review & Approval

========================================================
DESIGN STYLE
========================================================

The UI should resemble:
- Salesforce
- Shopify Admin
- modern enterprise SaaS
- AI onboarding workspace

Avoid:
- cluttered screens
- old enterprise styling
- developer-centric UI

Use:
- clean spacing
- cards
- workspace layouts
- sticky side panels
- subtle animations
- premium dashboard feel

========================================================
FINAL EXPECTED DEMO FLOW
========================================================

1. Partner opens onboarding portal
2. Uploads CSV or selects attributes
3. AI generates mappings
4. Vector DB retrieves semantic matches
5. Similarity engine ranks candidates
6. Rules engine validates mappings
7. Partner reviews mappings
8. Business user approves
9. Approved mappings stored into ChromaDB
10. Future recommendations improve automatically
