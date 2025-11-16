# 🗺️ Prompt2Map
A full-stack spatial analysis pipeline demonstrating Query-to-Visualization and AI-assisted (Prompt-to-Map) workflows.

This repository documents a comprehensive, end-to-end workflow for geospatial data processing, analysis, visualization, and application development. The project demonstrates a data pipeline from initial KML datasets through cloud-based spatial SQL queries in **PostGIS**, multi-platform visualization (**Google Earth**, **ArcGIS**, **OpenLayers**), and rapid prototyping using AI code-generation tools (**Dyad**, **Google AI Studio**).

---

## 🚀 Technical Overview & Data Flow

This project executes a full-stack spatial analysis workflow:

1.  **Data Ingestion:** A base `.kml` dataset (`spatialData.kml`) serves as the initial data source.
2.  **Database Analysis (Query-to-Viz):** The data is processed in a **PostGIS** database (hosted on Neon) to perform advanced spatial SQL queries. Key operations include **`ST_ConvexHull`** for boundary computation and a **K-Nearest Neighbors (KNN)** search to find the four closest features.
3.  **Data Export:** The results of the PostGIS queries are exported as a new KML file (`spatialDataConvexHullandFourNeighbours.kml`).
4.  **Multi-Platform Visualization & Validation:** The base data and query results are rendered and validated across multiple clients:
    * **Desktop GIS:** **Google Earth** and **ArcGIS** are used for 3D visualization and validation against industry-standard rendering engines.
    * **Web GIS:** A custom **OpenLayers** application parses and renders the KML data on a client-side, interactive web map.
5.  **AI-Assisted Development (Prompt-to-Map):** Generative AI tools are leveraged to accelerate development:
    * **Dyad:** Used to generate the initial HTML/CSS/JS boilerplate for a web application, which was then manually refactored for improved layout and functionality.
    * **Google AI Studio:** Employed for prompt engineering to generate and debug spatial visualization code snippets.

---

## 🛠️ Technology Stack

| Technology | Implementation Details |
| :--- | :--- |
| **PostGIS** | Used for spatial SQL queries (`ST_ConvexHull`, k-NN). Deployed on **Neon** cloud platform. |
| **OpenLayers** | Client-side JavaScript library used to parse `.kml` vector data and render it on an interactive web map. |
| **Google Earth** | Desktop client for 3D KML visualization and verification of query outputs (e.g., convex hull). |
| **ArcGIS Pro** | Professional GIS software used for comparative analysis and validation of query results. |
| **Dyad** | AI agent used to generate initial boilerplate (HTML, CSS, JS) for a web application. |
| **Google AI Studio** | LLM environment used for prompt engineering to generate and refine spatial data-driven code. |
| **KML** | Key data interchange format for representing geographic features and query results. |

---

## 📁 Repository Structure & Artifacts

### 1. & 2. KML Visualization
* **Artifacts:** `Spatial Data - Google Earth Screenshot.png`, `KML Viewer.png`
* **Notes:** Confirms the baseline rendering integrity of `spatialData.kml` in standard desktop and web-based KML viewers.

### 3. PostGIS Analysis
* **Artifacts:** `Convex Hull.png`, `Four Nearest Neighbours.png`, `Neon PostGIS Extension Query.png`, `Neon Four Nearest Neighbours Data Query.png`
* **Notes:** Contains screenshots of the exact spatial SQL queries run against the **Neon**-hosted PostGIS database. This section validates the execution of `ST_ConvexHull` and a k-NN query, with the results visualized in Google Earth.

### 4. OpenLayers Implementation
* **Artifacts:** `openLayers.html`, `OpenLayers Layout.png`
* **Notes:** A self-contained HTML file demonstrating a client-side web map. The OpenLayers library is used to fetch, parse, and render the KML vector layers, showing a lightweight alternative to desktop GIS.

### 5. ArcGIS Validation
* **Artifacts:** `ArcGIS Screenshot.png`
* **Notes:** The data is rendered in ArcGIS Pro to provide a comparative validation of the spatial features and query results against an industry-standard GIS platform.

### 6. Dyad (AI-Generated Application)
* **Artifacts:** `Dyad Initial Prompt.png`, `WebApp Code/`
* **Notes:** Demonstrates an AI-first workflow. Dyad generated the initial `index.html`, `style.css`, and `script.js`. These files were then **manually refactored** to improve DOM structure, interaction, and styling, moving from a pure AI-generated prototype to a refined application.

### 7. & 8. Google AI Studio
* **Artifacts:** `Google AI Studio Prompt.png`, `Google AI Studio Code Output.png`
* **Notes:** These files document the prompt engineering process used to generate Python and JavaScript code snippets for spatial data handling and visualization. This serves as a test of using LLMs for geospatial-specific coding tasks.

### 🗃️ Core Datasets
* **Artifacts:** `spatialData.kml`, `spatialDataConvexHullandFourNeighbours.kml`, `mygeodata.zip`
* **Notes:** The input and output KML files. `spatialDataConvexHullandFourNeighbours.kml` is the direct artifact from the PostGIS analysis.

---

## 🚀 Usage & Replication

### Client-Side Web Applications
No server setup is required.
1.  **OpenLayers Map:** Open `4. OpenLayers/openLayers.html` in a local browser.
2.  **Dyad-Generated App:** Open `6. Dyad/WebApp Code/index.html` in a local browser.

### KML & GIS Analysis
1.  Install **Google Earth Pro** or **QGIS** (open-source).
2.  Load `spatialData.kml` to see the base dataset.
3.  Load `spatialDataConvexHullandFourNeighbours.kml` to validate the PostGIS query results.

### PostGIS Query Verification
Review the screenshots in `3. PostGIS/` to see the exact SQL syntax (e.g., `Neon Four Nearest Neighbours Data Query.png`) used for the analysis.