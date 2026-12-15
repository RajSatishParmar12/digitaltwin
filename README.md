# OncoTwin Frontend Prototype

A Next.js App Router frontend starter for an oncology digital-twin research platform.

## 1. Requirements
- Node.js 20.9+ (recommended)
- npm

## 2. Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## 3. Included
- Responsive oncology workspace layout
- Sidebar navigation and patient overview
- Synthetic patient profile
- Recharts longitudinal trend visualization
- Patient journey timeline
- AI prediction placeholder
- Clinical data completeness panel
- Add-patient-data modal placeholder

## 4. Important prototype notes
All displayed patient details, counts, dates, chart points and timeline events are synthetic UI examples. They are not real patient data, clinical advice, or validated model outputs. The upload control is only a UI placeholder; it does not upload or store files.

## 5. Suggested next implementation steps
1. Add authentication and role-based access.
2. Define the canonical patient data schema with the backend teammate.
3. Connect patient list and patient-detail APIs.
4. Replace illustrative chart data with verified, timestamped observations.
5. Add secure document upload and extraction workflow.
6. Connect the AI inference API only after its input/output contract and validation are agreed.
7. Add audit logs, access controls, encryption and consent workflows before handling real patient information.


## Design update — Dark Glass + Neumorphism

The dashboard now uses a dark navy clinical-tech theme with teal accents. Glass-like translucent panels and a blurred workspace header are paired with subtle neumorphic shadows and inset controls. The layout remains responsive.

This remains a frontend prototype:
- The patient profile and chart values are synthetic examples.
- Navigation currently changes the active section label; dedicated section pages are not implemented yet.
- The document upload control is a UI placeholder and does not transmit files.
- Authentication, backend APIs, EMR parsing, persistence, audit logging and model inference are not connected.
- Do not enter or upload real patient information.
