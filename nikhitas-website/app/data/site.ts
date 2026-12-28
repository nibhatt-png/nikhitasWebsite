export type Experience = {
  dates: string;
  role: string;
  place: string;
  plant: string;
  plantTilt: number;
  bullets: string[];
};

export type Project = {
  slug: string;
  title: string;
  org: string;
  summary: string;
  stack: string;
  links: { label: string; href: string }[];
  problem: string;
  built: string[];
  results: string[];
};

export const hero = "hi, i'm nikhita";

export const about = [
  "i'm nikhita, a computer science and economics student at harvey mudd and claremont mckenna college. i love building things that leave spaces better than i've found them. lately, i've been working on a machine learning model to classify crops in Nepal and a web application that makes air quality data more accessible.",
  "i'm most drawn to machine learning, artificial intelligence, signal processing, full-stack development, and product management.",
  "outside of class i'm a huge matcha enthusiast, and i am always trying new cafes in the SoCal area. i also just finished my first triathlon and am looking to do another one soon!"
];

export const contact = {
  message: "please reach out, i'd love to chat!",
  email: "nibhatt@g.hmc.edu",
  linkedin: "https://www.linkedin.com/in/nikhitab/",
};

export const experience: Experience[] = [
  {
    dates: "Aug–Dec 2026",
    role: "Machine Learning Developer",
    place: "Center for Environmental and Sustainable Agricultural Research",
    plant: "/assets/plant-tulip.svg",
    plantTilt: -5,
    bullets: [
      "Developing a computer vision pipeline for Nepal's cropland and crop types using Sentinel-1/2 SAR/optical imagery, AlphaEarth embeddings and DEM-derived elevation, slope and aspect to address topographic shadowing.",
      "Training supervised models on manually labeled Google Earth Engine polygons, reaching 86% accuracy (2x baseline); benchmarking geospatial foundation models (Prithvi-EO, SITSMamba, Messis) for crop labeling."
    ]
  },
  {
    dates: "Apr 2026–Present",
    role: "Machine Learning Fellow",
    place: "Break Through Tech",
    plant: "/assets/plant-lavender.svg",
    plantTilt: 4,
    bullets: [
      "Creating a document-search assistant over 100 SEC ABS filings using retrieval-augmented generation (RAG); implemented ingestion, embeddings, pgvector semantic search and a REST API with cited LLM answers for PIMCO, with a recall rate of 91% and an accuracy of 86%."
    ]
  },
  {
    dates: "Jan 2026–Present",
    role: "Researcher",
    place: "LILAQ Lab, Harvey Mudd College",
    plant: "/assets/plant-fern.svg",
    plantTilt: -3,
    bullets: [
      "Engineered and deployed a Python pipeline connecting air-quality sensors to Google Firestore and a Next.js/React dashboard delivering real-time visualizations to 1,500+ users.",
      "Authored a Python library for the PurpleAir sensor network with automated data cleaning, A/B sensor-channel quality checks, EPA-standard 24-hour AQI calculations, and Folium/Matplotlib visualizations."
    ]
  },
  {
    dates: "Sep 2025–Present",
    role: "Green Consultant",
    place: "Roberts Environmental Center",
    plant: "/assets/plant-daisy.svg",
    plantTilt: 5,
    bullets: [
      "Determined methods of quantifying the economic benefits of marine ecosystem services to develop valuation frameworks for future investment and pricing strategy for Blusink, a carbon sequestration technology company, and published the results.",
      "Researched material circularity standards for RESET, a global building sustainability certification, to identify partnership opportunities and policy gaps, and advised on its expansion into the US market.",
      "Determined recommendations for Claremont McKenna's rebuilding of Bauer Center that focused on material circularity and sustainable demolition practices."
    ]
  },
  {
    dates: "May–Aug 2026",
    role: "Software Engineering Intern",
    place: "Medical Research Analytics and Informatics Alliance",
    plant: "/assets/plant-eucalyptus.svg",
    plantTilt: -4,
    bullets: [
      "Built a Python tool that ingests workplans and extracts the requirements into JSON, then validates CSVs against those requirements with regex, fuzzy matching and encoding normalization, packaged as a Tkinter/PyInstaller application.",
      "Cut workplan processing time by 90% and replaced manual file-by-file review for 10+ partner health systems, giving MRAIA staff an exportable CSV of each issue so they can flag issues faster."
    ]
  },
  {
    dates: "May 2023–Oct 2024",
    role: "AI Implementation Intern",
    place: "Schladen Lab, Catholic University",
    plant: "/assets/plant-poppy.svg",
    plantTilt: 3,
    bullets: [
      "Developed and ran an automated Python testing harness with RAGAS to benchmark five LangChain RAG pipelines; measured faithfulness, answer relevancy and context precision to guide model selection for a VA contract.",
      "Automated processing of 300+ interview transcripts with a multi-stage Python pipeline using prompt chaining, structured JSON extraction and semantic deduplication."
    ]
  }
];

export const projects: Project[] = [
  {
    slug: "steeladvisory",
    title: "SteelAdvisory",
    org: "MIT Energy & Climate Hack",
    summary: "A FastAPI/Next.js app for Array Technologies that compares steel suppliers and purchasing strategies, balancing cost and emissions with forecasting, MILP optimization and Monte Carlo simulation.",
    stack: "Python · FastAPI · Next.js · PuLP",
    links: [
      {
        label: "Read the code",
        href: "https://github.com/mgopal64/SteelAdvisory-MITEC-25"
      }
    ],
    problem: "Array Technologies needed a way to choose steel suppliers and purchasing strategies that balance cost against emissions, within budget and tonnage limits.",
    built: [
      "Built a FastAPI/Next.js app to compare steel suppliers and purchasing strategies.",
      "Combined time-series forecasts, mixed-integer linear programming (PuLP), Pareto optimization and Monte Carlo simulation to weigh cost against emissions."
    ],
    results: [
      "[A result, such as how your team placed or the savings the tool found]"
    ]
  },
  {
    slug: "policypulse",
    title: "PolicyPulse",
    org: "Congressional bill search",
    summary: "A full-stack app that ingests 10,000+ congressional bills, with pgvector semantic search and LLM answers through FastAPI, plus a Next.js frontend that gives cited answers and summaries.",
    stack: "TypeScript · Python · FastAPI · Next.js · pgvector",
    links: [
      {
        label: "Try the app",
        href: "https://policypulse-dqui.vercel.app/"
      },
      {
        label: "Read the code",
        href: "https://github.com/nibhatt-png/policyPulse"
      }
    ],
    problem: "Congressional bills are long and hard to search, which makes it difficult to find out what a bill actually says.",
    built: [
      "Built ingestion for 10,000+ congressional bills.",
      "Added pgvector semantic search and LLM inference through FastAPI REST APIs.",
      "Shipped a Next.js frontend that gives cited answers and summaries."
    ],
    results: [
      "[A result, such as how many people use it or what they can now do]"
    ]
  },
  {
    slug: "capricorn-data-validation-tool",
    title: "CAPriCORN Data Validation Tool",
    org: "Medical Research Analytics and Informatics Alliance",
    summary: "A Python tool that extracts file and column requirements from clinical workplans as JSON, then validates partner CSVs against them, cutting workplan processing time by 90%.",
    stack: "Python · Regex & fuzzy matching · Tkinter · PyInstaller",
    links: [],
    problem: "Data from partner health systems had to be checked by hand against hundreds of inconsistent clinical workplans.",
    built: [
      "Extracted file and column requirements from workplans as JSON using XML traversal and LLM prompt chaining.",
      "Built a row-level CSV validator with regex, fuzzy matching and encoding normalization.",
      "Packaged it as a Tkinter/PyInstaller Windows app for clinical staff."
    ],
    results: [
      "Cut workplan processing time by 90%.",
      "Replaced manual file-by-file review for 10+ partner health systems, with an exportable CSV of every issue."
    ]
  },
  {
    slug: "crop-classification-nepal",
    title: "Crop Classification in Nepal",
    org: "Center for Environmental and Sustainable Agricultural Research",
    summary: "A computer vision pipeline that maps Nepal's cropland and crop types from Sentinel-1/2 imagery, AlphaEarth embeddings and terrain data, reaching 86% accuracy (2x baseline).",
    stack: "Python · Google Earth Engine · Sentinel-1/2",
    links: [
      {
        label: "Read the code",
        href: "https://github.com/AlphaCMaB/CESAR-Crop-Classification"
      }
    ],
    problem: "Mapping crops in Nepal is hard because steep terrain casts shadows that confuse satellite imagery.",
    built: [
      "Built a computer vision pipeline using Sentinel-1/2 SAR and optical imagery, AlphaEarth embeddings, and DEM-derived elevation, slope and aspect.",
      "Trained supervised models on manually labeled Google Earth Engine polygons.",
      "Benchmarked geospatial foundation models (Prithvi-EO, SITSMamba, Messis) for crop labeling."
    ],
    results: [
      "Reached 86% accuracy, 2x the baseline."
    ]
  },
  {
    slug: "air-quality-dashboard",
    title: "Air Quality Dashboard",
    org: "LILAQ Lab, Harvey Mudd College",
    summary: "A Python pipeline and Next.js/React dashboard that brings real-time readings from air-quality sensors to 1,500+ users.",
    stack: "Python · Google Firestore · Next.js · React",
    links: [],
    problem: "Readings from local air-quality sensors were hard for the community to access and understand.",
    built: [
      "Engineered a Python pipeline connecting air-quality sensors to Google Firestore and a Next.js/React dashboard.",
      "Wrote a Python library for the PurpleAir sensor network with automated data cleaning, A/B sensor-channel checks, EPA-standard 24-hour AQI calculations and Folium/Matplotlib visualizations."
    ],
    results: [
      "Real-time visualizations for 1,500+ users."
    ]
  },
  {
    slug: "claremont-legislative-viewer",
    title: "Claremont Legislative Viewer",
    org: "Harvey Mudd Office for Civic and Community Engagement",
    summary: "A web tool that makes Claremont city legislation easier to find and understand, built during my internship with the Office for Civic and Community Engagement.",
    stack: "[Tech stack]",
    links: [
      {
        label: "Try the tool",
        href: "https://claremontlegviewer-loihy49oy-nibhatt-pngs-projects.vercel.app/"
      }
    ],
    problem: "Claremont's local legislation is hard for residents to find and read, so many people don't know what their city is deciding.",
    built: [
      "[What you built, such as search or plain-language summaries]",
      "[How you built it]"
    ],
    results: [
      "[A result, such as who uses it]"
    ]
  },
  {
    slug: "rag-document-search-assistant",
    title: "RAG Document Search Assistant",
    org: "Break Through Tech × PIMCO",
    summary: "A document-search assistant over 100+ SEC ABS filings, with pgvector semantic search and cited LLM answers, reaching 91% recall and 86% accuracy.",
    stack: "Python · RAG · pgvector · REST API",
    links: [
      {
        label: "Read the code",
        href: "https://github.com/Break-Through-Tech/PIMCO-1A-ai-surveillance-analysis-based-on-abs-prospectuses"
      }
    ],
    problem: "Analysts needed to search 100+ long SEC asset-backed securities filings and get answers they could trust.",
    built: [
      "Implemented ingestion and text embeddings for the filings.",
      "Built pgvector semantic search and a REST API that returns cited LLM answers."
    ],
    results: [
      "91% recall and 86% accuracy."
    ]
  },
  {
    slug: "socal-energy-demand-forecasting",
    title: "Southern California Energy Demand Forecasting",
    org: "Roberts Environmental Center · Renewable Energy Team",
    summary: "A whitepaper for Southern California Edison estimating how many households will adopt plug-in balcony solar under SB 868 by 2030.",
    stack: "ArcGIS Online · Census & ACS data · Bass diffusion modeling",
    links: [
      {
        label: "Read the whitepaper",
        href: "https://docs.google.com/document/d/189AN7dvu4Zm3bCBW-g7xnqXKdNJj136KBU7orD5LWh0/edit?usp=sharing"
      }
    ],
    problem: "SB 868 lets Californians install plug-in solar without telling their utility, starting in 2027, so SCE won't know where these systems are or how much they'll reduce demand.",
    built: [
      "Mapped SCE's service territory against 221,439 Census blocks in ArcGIS to count about 4.7 million households, and identified 3.7 million with outdoor space for a system.",
      "Segmented households by income and by whether they rent or own, using American Community Survey and American Housing Survey data.",
      "Projected adoption with a Bass diffusion model calibrated to Germany's balcony solar market, across four scenarios that vary landlord approval and lower-income rebates."
    ],
    results: [
      "Estimated that 160,000 to 221,000 SCE households (3.4% to 4.7%) adopt by 2030.",
      "Showed that adoption among renters and lower-income households depends heavily on landlord and rebate policy."
    ]
  },
  {
    slug: "bauer-center-demolition",
    title: "Bauer Center Demolition Sustainability Recommendations",
    org: "Roberts Environmental Center",
    summary: "Recommendations for Claremont McKenna's rebuild of the Bauer Center, focused on material circularity and sustainable demolition practices.",
    stack: "Sustainability research · Material circularity",
    links: [],
    problem: "Claremont McKenna is rebuilding the Bauer Center and wanted to reduce the environmental impact of demolishing the old building.",
    built: [
      "Researched material circularity and sustainable demolition practices.",
      "Wrote recommendations for the rebuild."
    ],
    results: [
      "[A result, such as which recommendations were adopted]"
    ]
  }
];
