# VAYUNI – Women Support & Awareness Portal

A beginner-friendly MERN stack educational project. Visitors can browse verified information about women's rights, government schemes, helplines and support organizations. Administrators can sign in and manage resources.

## Design inspiration
The information-first structure takes inspiration from Pink Shakti's public focus on safety, awareness, rights and women-specific schemes. VAYUNI has its own name, logo and pink/lavender visual identity; it does not copy Pink Shakti's branding or claim affiliation.

## Features
- Public home page, resource list, search, category filter and resource detail page
- Admin login, protected dashboard, create/edit/delete resource
- Express REST API, MongoDB/Mongoose validation
- bcrypt password hashing and JWT authorization
- Responsive Pink Shakti-inspired layout with VAYUNI branding, Indian women awareness imagery, category tiles, scheme and helpline panels, motivational quote and awareness gallery
- Starter resources across all four categories, including official Government of India scheme pages and national helpline contacts
- Seed script to create the first admin and sample resources

## Technologies
React + Vite, React Router, CSS, Fetch API, Node.js, Express, MongoDB Atlas, Mongoose, bcryptjs, JSON Web Token.

## Requirements
Node.js 20 or newer and MongoDB local or MongoDB Atlas.

## Setup
1. Extract the ZIP.
2. Open the extracted `VAYUNI-Women-Support-Portal` folder in VS Code.
3. Open a terminal in the project root.
4. Install root and app dependencies:
   ```bash
   npm install
   npm run install:all
   ```
5. Create `server/.env` by copying `server/.env.example`.
6. Put your MongoDB connection string in `MONGO_URI`. Set a long random `JWT_SECRET`.
7. Set `CLIENT_URL=http://localhost:5173`.
8. Create the first admin and insert starter data:
   ```bash
   npm run seed --prefix server
   ```
   Default demo admin: `admin@vayuni.local` / `VayuniAdmin123!`
   Change these values in `server/seed/seed.js` before running the seed script for any real deployment. Do not use the demo password online.
9. Start both apps from the root:
   ```bash
   npm run dev
   ```
10. Open http://localhost:5173

The API runs at http://localhost:5000. You can also start each app separately with `npm run dev --prefix server` and `npm run dev --prefix client`.

## Environment variables
Server (`server/.env`):
- `PORT` – API port, default 5000
- `MONGO_URI` – MongoDB connection string
- `JWT_SECRET` – private signing secret
- `JWT_EXPIRES_IN` – token lifetime, default 1d
- `CLIENT_URL` – allowed frontend origin

Client (`client/.env`):
- `VITE_API_URL` – API base URL, default http://localhost:5000/api

Never commit `.env` files, passwords or real secrets.

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Admin login |
| GET | `/api/resources` | Public | List/search/filter resources |
| GET | `/api/resources/:id` | Public | Resource details |
| POST | `/api/resources` | Admin JWT | Create resource |
| PUT | `/api/resources/:id` | Admin JWT | Update resource |
| DELETE | `/api/resources/:id` | Admin JWT | Delete resource |
| GET | `/api/health` | Public | API health check |

Send `Authorization: Bearer <token>` for protected routes.

## Postman quick tests
1. `POST http://localhost:5000/api/auth/login` with JSON:
   `{ "email": "admin@vayuni.local", "password": "VayuniAdmin123!" }`
2. Copy `token` from response.
3. Test public GET routes.
4. Test POST/PUT/DELETE with `Authorization: Bearer <token>` and JSON resource fields.

## Starter content and responsible fact checking
Starter records point to official Indian government sources. Helpline numbers are included only where listed by official government sources; local availability and procedures can vary. Before publishing a phone number, scheme eligibility, legal explanation or organization contact, check the current official government/organization page and record the date checked. This project is informational and is not a substitute for emergency services or professional legal advice.

Official starting points used for the starter records (reviewed 17 Dec 2026):
- Ministry of Women and Child Development: https://www.wcd.gov.in/
- Mission Shakti portal (scheme components and national helplines): https://missionshakti.wcd.gov.in/
- PMMVY official Ministry page: https://www.wcd.gov.in/public/women/pradhan-mantri-matru-vandana-yojna
- Emergency Response Support System 112: https://112.gov.in/
- National Cyber Crime Reporting Portal: https://cybercrime.gov.in/
- Tele-MANAS: https://telemanas.mohfw.gov.in/
- National Legal Services Authority: https://nalsa.gov.in/
- National Commission for Women: https://www.ncw.gov.in/
- India Code: https://www.indiacode.nic.in/
- SHe-Box: https://shebox.wcd.gov.in/

National helpline numbers shown in the project are listed on Government of India sources: Women Helpline 181, Emergency 112, Child Helpline 1098, Legal Aid 15100, Cyber Crime 1930 and Tele-MANAS 14416. Service availability and procedures can vary; users should check the official service portal. VAYUNI is an independent educational project, not a Government of India website.

Images in `client/public/` are AI-generated illustrative awareness images, not documentary photographs of actual beneficiaries or events.

## AI-assisted development record
Example prompts used:
1. "Create a beginner-friendly Express/Mongoose resource CRUD API with validation." Checked route behavior and validation manually with Postman.
2. "Build a React resource list with title search and category filter using useState/useEffect." Checked filtering with sample records and corrected field names to match the API.
3. "Explain JWT middleware and bcrypt password hashing for an admin-only dashboard." Checked that public GET routes remain public and all write routes reject missing/invalid tokens.

AI-generated facts were not treated as authoritative. Official source links must be checked before adding real helpline numbers or scheme details.

## Screenshots for submission
Capture these pages after running the app:
1. Home page
2. Resources list with search/filter
3. Resource detail
4. Admin dashboard
5. Add resource form

## Deployment
Deploy the frontend (for example, on a static hosting platform) and backend (on a Node hosting platform). Configure environment variables on the hosting provider and use MongoDB Atlas. Update `VITE_API_URL`, `CLIENT_URL`, and CORS settings to match deployed URLs. Do not deploy with the demo admin password.

## Official information sources (checked 17 December 2026)

The starter database includes links to official Government of India sources. Information can change; verify eligibility, application steps and local service availability on the linked page before publishing or relying on it.

- Women Helpline 181 and service description: https://www.wcd.gov.in/public/women/help
- Emergency Response Support System 112: https://www.mha.gov.in/emergency-response-support-system-erss
- Mission Shakti and its components: https://missionshakti.wcd.gov.in/
- PMMVY scheme information: https://www.wcd.gov.in/women/pradhan-mantri-matru-vandana-yojna
- NALSA legal services and helpline information: https://nalsa.gov.in/
- National Commission for Women: https://www.ncw.gov.in/
- India Code: https://www.indiacode.nic.in/

The Ministry of Women and Child Development notes that Women Helpline 181 is operational in most States/UTs and that availability can vary. Emergency number 112 is the unified emergency response number. For immediate danger, contact local emergency services.

## Sample AI prompts and verification

1. Prompt: "Create a beginner-friendly React homepage for a women support portal with a soft pink theme." Review: adjusted layout for mobile screens and checked navigation and image paths locally.
2. Prompt: "Suggest official Government of India sources for women's schemes and support services." Review: retained only official government/authority URLs and checked scheme and helpline details against the linked pages; AI output was not treated as a source of truth.
3. Prompt: "Review this Express/Mongoose resource API for validation and admin-only access." Review: manually checked route middleware, required fields, and CRUD behavior in Postman before use.

## Images and branding

The VAYUNI logo supplied for this project is stored at `client/public/vayuni-logo.webp`. The homepage photographs in `client/public/vayuni-women-awareness.png` and `client/public/vayuni-awareness-workshop.png` are AI-generated illustrative images, not documentary photographs of real events or identifiable people.

### Additional 2026 helpline source checks
- Women Helpline 181: https://www.wcd.gov.in/offerings/women--helpline--scheme
- Child Helpline 1098: https://www.wcd.gov.in/child/child-helpline
- National helpline directory: https://www.india.gov.in/directory/helpline
- PIB / Ministry of WCD 2026 release listing 181, 112, 1515, 1930, 15100, 14416 and 1098: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2292205&lang=1&reg=6
- PMMVY official scheme page: https://www.wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana
