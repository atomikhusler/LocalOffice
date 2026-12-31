/* LocalOffice — Future-Proof Tool Registry (v3.3.0 — 14 Tools Ready)
   Place at: shared/tools-registry.js

   HOW TO ADD FUTURE TOOLS (scales cleanly to 100+ tools):
   Append a new object to the TOOLS array below.
   - `tagline`: short 4–7 word subtitle shown on the card.
   - `desc` & `keywords`: indexed for instant search.
*/

(function (global) {
  "use strict";

  const CATEGORIES = [
    { id: "all",      label: "All" },
    { id: "slides",   label: "Slides" },
    { id: "pdf",      label: "PDF" },
    { id: "compress", label: "Compress" },
    { id: "images",   label: "Images" },
    { id: "sign-id",  label: "Sign & ID" },
    { id: "office",   label: "Office" }
  ];

  const TOOLS = [
    {
      id: "pdf-to-pptx",
      title: "PDF to HD PPTX",
      tagline: "Lock PDF pages as sharp slides",
      desc: "Convert selected PDF pages into razor-sharp image slides. Full control over page ranges, portrait/landscape filters, slide orientation, and 150–300 DPI.",
      href: "./tools/pdf-to-pptx.html",
      icon: "slides",
      accent: "#3b82f6",
      categories: ["slides", "pdf"],
      keywords: "pdf ppt pptx powerpoint slides landscape portrait hd dpi odia hindi regional fonts locked image",
      status: "ready",
      version: "2.1"
    },
    {
      id: "pdf-compressor",
      title: "Target-Size Compressor",
      tagline: "Hit exact KB limits for portals",
      desc: "Shrink bloated PDFs and images locally using WhatsApp/Email presets or an exact KB target (e.g., under 200 KB for government & exam portals).",
      href: "./tools/pdf-compressor.html",
      icon: "compress",
      accent: "#10b981",
      categories: ["compress", "pdf", "images"],
      keywords: "compress shrink size kb mb 200kb 100kb whatsapp email govt exam portal optimize reduce grayscale",
      status: "ready",
      version: "1.1"
    },
    {
      id: "images-to-pptx",
      title: "Images to PPTX / PDF",
      tagline: "Pack photos into decks or PDFs",
      desc: "Batch-pack photos or scanned pages into clean Landscape or Portrait PowerPoint decks or printable PDFs with 1, 2, or 4 images per slide.",
      href: "./tools/images-to-pptx.html",
      icon: "gallery",
      accent: "#8b5cf6",
      categories: ["slides", "images"],
      keywords: "jpg png webp photos batch album pptx pdf slides landscape portrait grid",
      status: "ready",
      version: "1.1"
    },
    {
      id: "pdf-organiser",
      title: "PDF Page Organiser",
      tagline: "Merge, reorder, rotate & split",
      desc: "Losslessly merge multiple PDFs, delete unwanted pages, reorder, duplicate, rotate 90°, or split/extract selected pages—zero uploads.",
      href: "./tools/pdf-organiser.html",
      icon: "layers",
      accent: "#f59e0b",
      categories: ["pdf"],
      keywords: "merge split delete reorder rotate duplicate pages pdf surgery combine rearrange extract",
      status: "ready",
      version: "1.0"
    },
    {
      id: "pdf-to-images",
      title: "PDF to HD Images",
      tagline: "Extract pages as PNG, JPG or ZIP",
      desc: "Extract selected PDF pages as crisp 150–300 DPI PNG, JPEG, or WebP snapshots bundled into a single downloadable ZIP archive.",
      href: "./tools/pdf-to-images.html",
      icon: "camera",
      accent: "#06b6d4",
      categories: ["pdf", "images"],
      keywords: "extract png jpg jpeg webp zip snapshot high resolution convert pages",
      status: "ready",
      version: "1.2"
    },
    {
      id: "redact",
      title: "Permanent Redact",
      tagline: "Black out sensitive PDF & photo info",
      desc: "Permanently burn out sensitive details on PDFs or photos by flattening redacted pages to pixels so hidden text can never be copied.",
      href: "./tools/redact.html",
      icon: "shield",
      accent: "#ef4444",
      categories: ["pdf", "sign-id", "images"],
      keywords: "redact blackout hide mask privacy aadhaar account number bank statement censor whiteout",
      status: "ready",
      version: "1.0"
    },
    {
      id: "pdf-memo",
      title: "Smart PDF Memo Writer",
      tagline: "Add Memo No., Date, text & authority sign",
      desc: "Write official memos & endorsements onto any PDF with optional Memo No., Date, rich-text formatting, and authority signature—supports Odia, Hindi & English.",
      href: "./tools/pdf-memo.html",
      icon: "pen",
      accent: "#38bdf8",
      categories: ["pdf", "office"],
      keywords: "memo letter endorsement clerk note copy forwarded authority signature date odia hindi pdf editor",
      status: "ready",
      version: "1.0"
    },
    {
      id: "pdf-watermark",
      title: "Watermark & Page Numbers",
      tagline: "Add Copy stamps, headers & numbering",
      desc: "Losslessly add diagonal stamps (Copy, Self-Attested, Confidential), headers, footers, and Page X of N numbering to any PDF.",
      href: "./tools/pdf-watermark.html",
      icon: "pen",
      accent: "#0ea5e9",
      categories: ["pdf", "office"],
      keywords: "watermark stamp copy self attested confidential draft page numbers header footer pdf",
      status: "ready",
      version: "1.0"
    },
    {
      id: "id-card-merger",
      title: "ID Card A4 Merger",
      tagline: "Front & back on one printable sheet",
      desc: "Snap or upload the front and back of an ID card, PAN, or license and auto-align both cleanly onto a single printable 300 DPI A4 PDF.",
      href: "./tools/id-card-merger.html",
      icon: "idcard",
      accent: "#ec4899",
      categories: ["sign-id", "pdf", "images"],
      keywords: "id card aadhaar pan passport license voter front back a4 merge print photocopy",
      status: "ready",
      version: "1.0"
    },
    {
      id: "passport-photo",
      title: "Passport Photo Sheet",
      tagline: "35×45 mm sheet & exact KB portal photo",
      desc: "Crop portraits to 35×45 mm, 2×2 in, or PAN size, export a single photo under 50 KB for exam portals, or print an A4 sheet of 4–20 copies.",
      href: "./tools/passport-photo.html",
      icon: "camera",
      accent: "#a855f7",
      categories: ["sign-id", "images"],
      keywords: "passport photo 35x45 2x2 pan stamp size a4 sheet 50kb exam portal crop",
      status: "ready",
      version: "1.0"
    },
    {
      id: "signature-stamper",
      title: "Signature & PDF Stamper",
      tagline: "Transparent sign pad & PDF stamp",
      desc: "Draw a signature with finger/stylus or strip white paper from a photo into a transparent PNG and stamp it directly onto any PDF page.",
      href: "./tools/signature-stamper.html",
      icon: "pen",
      accent: "#6366f1",
      categories: ["sign-id", "pdf"],
      keywords: "sign signature stamp transparent png white background remove pdf form",
      status: "ready",
      version: "1.1"
    },
    {
      id: "image-converter",
      title: "Converter & EXIF Scrubber",
      tagline: "Convert formats & strip GPS data",
      desc: "Convert WebP, AVIF, PNG, and JPG in bulk, resize dimensions, and strip hidden GPS location, camera EXIF & motion-photo metadata.",
      href: "./tools/image-converter.html",
      icon: "shield",
      accent: "#14b8a6",
      categories: ["images", "compress"],
      keywords: "exif gps metadata privacy scrub strip webp avif png jpg resize batch lossless motion photo",
      status: "ready",
      version: "1.1"
    },
    {
      id: "doc-scanner",
      title: "Document Scanner",
      tagline: "Perspective crop & shadow removal",
      desc: "Capture documents via camera with manual 4-corner perspective straightening and shadow-removal B&W filters—an ad-free Microsoft Lens alternative.",
      href: "./tools/doc-scanner.html",
      icon: "scan",
      accent: "#f97316",
      categories: ["images", "pdf"],
      keywords: "scan scanner camera lens crop perspective deshadow shadow blackboard receipt a4 pdf",
      status: "ready",
      version: "1.1"
    },
    {
      id: "office-calc",
      title: "Amount in Words & Age Calc",
      tagline: "₹ Lakhs/Crores & exact form age math",
      desc: "Convert ₹ figures into words (Lakhs & Crores) for bills/cheques, calculate exact age as on any date, and add/subtract days for office forms.",
      href: "./tools/office-calc.html",
      icon: "default",
      accent: "#22c55e",
      categories: ["office"],
      keywords: "amount words rupees lakh crore cheque bill voucher age calculator date gap days months years",
      status: "ready",
      version: "1.0"
    }
  ];

  global.LOCALOFFICE_REGISTRY = {
    version: "3.3.0",
    categories: CATEGORIES,
    tools: TOOLS
  };
})(window);
