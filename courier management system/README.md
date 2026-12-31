# SwiftCourier — Courier Management System (Angular + JSON Server)

A beginner-friendly **Courier Management System** built with **Angular 21**, **TypeScript**, **Reactive Forms**, **Angular Router**, **Angular HttpClient**, **RxJS**, and **JSON Server**.

This project demonstrates:
- Angular `HttpClient` configuration (`provideHttpClient()`)
- REST API CRUD operations (`GET`, `GET by ID`, `POST`, `PUT`, `DELETE`)
- Full `HttpResponse` inspection (HTTP status codes such as `200`, `201`)
- Observable-based data handling with RxJS `catchError` error handling
- Angular Signals for clean zoneless UI updates
- Responsive dashboard, tables, forms, and shipment tracking

## Project Structure

```text
courier management system/
├── db.json                                        # Mock REST API database for JSON Server
├── package.json                                   # Project scripts & dependencies
└── src/
    ├── index.html
    ├── styles.css                                 # Global clean & responsive styles
    └── app/
        ├── app.config.ts                          # provideRouter + provideHttpClient
        ├── app.routes.ts                          # Application routes
        ├── app.ts / app.html / app.css            # Sidebar layout shell
        ├── models/
        │   └── courier.model.ts                   # Courier interface & status constants
        ├── services/
        │   └── courier.service.ts                 # HttpClient CRUD service + catchError
        └── components/
            ├── dashboard/                         # Summary KPIs & recent bookings
            ├── courier-list/                      # Table view with search, filter, delete
            ├── add-courier/                       # Reactive Form (HTTP POST)
            ├── edit-courier/                      # Reactive Form (HTTP GET + PUT)
            └── track-courier/                     # Search by ID + delivery progress bar
```

## REST API Endpoints (JSON Server)

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| GET    | `/couriers`     | Retrieve all courier records |
| GET    | `/couriers/:id` | Retrieve a courier by ID     |
| POST   | `/couriers`     | Add a new courier            |
| PUT    | `/couriers/:id` | Update an existing courier   |
| DELETE | `/couriers/:id` | Delete a courier record      |

## How to Run in VS Code

### 1. Open the project folder in VS Code
Open **File → Open Folder...** and select:
```text
courier management system
```

### 2. Install dependencies
Open a terminal in VS Code (`Ctrl + ~`) and run:
```bash
npm install
```
*(If `json-server` is not installed yet, run `npm install --save-dev json-server`.)*

### 3. Start the JSON Server mock API (Terminal 1)
```bash
npm run api
```
Your mock REST API will run at:
```text
http://localhost:3000/couriers
```

### 4. Start the Angular app (Terminal 2)
Open a **second** terminal in VS Code (`+` button in the terminal panel) and run:
```bash
npm start
```
Then open your browser at:
```text
http://localhost:4200
```

## Useful Sample Courier IDs (from `db.json`)
- `CR1001` — Delivered
- `CR1002` — In Transit
- `CR1003` — Out for Delivery
- `CR1004` — Booked
- `CR1005` — Picked Up
- `CR1006` — Delivered
- `CR1007` — Cancelled
- `CR1008` — In Transit

## Build for Production
```bash
npm run build
```
