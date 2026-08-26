# CampRide Admin Portal

Full runnable university project built with **Next.js App Router + JavaScript + Tailwind CSS + Supabase/PostgreSQL + Jest**.

## Modules
- Admin Authentication (demo login UI)
- Dashboard
- Passenger Management
- Driver Management
- Ride Management
- Payment Management
- Complaint Management
- Reports & Analytics
- System Settings

The project works immediately with built-in demo data. If Supabase is configured, it automatically loads real database rows.

## Run
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Connect Supabase
1. Create a Supabase project.
2. Open **SQL Editor → New query**.
3. Copy everything from `supabase/campride.sql` and click **Run**.
4. Copy `.env.local.example` to `.env.local`.
5. Add:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_publishable_or_anon_key
```
6. Restart:
```bash
npm run dev
```

## Demo login
The login screen currently accepts any email/password because this is a classroom demo. The displayed defaults are:
- Email: `admin@campride.com`
- Password: `admin123`

## Design Patterns

### 1. Singleton — Supabase Client
**Problem:** multiple modules need database access without repeatedly creating clients.

**File:** `lib/supabaseClient.js`

```mermaid
classDiagram
class SupabaseClient
class SupabaseClientProvider {
  -instance
  +getSupabaseClient()
}
SupabaseClientProvider --> SupabaseClient : creates once
```

### 2. Facade — Service API
**Problem:** UI components should not contain raw Supabase query details.

**Files:** `lib/patterns/facade/CampRideFacade.js`, `services/*.js`

```mermaid
classDiagram
class CampRideFacade {
  +getDashboardData()
}
class DriverService
class PassengerService
class RideService
class PaymentService
class ComplaintService
CampRideFacade --> DriverService
CampRideFacade --> PassengerService
CampRideFacade --> RideService
CampRideFacade --> PaymentService
CampRideFacade --> ComplaintService
```

### 3. Strategy — Fare Calculation
**Problem:** Standard and surge fares need interchangeable algorithms.

**File:** `lib/patterns/fare/FareStrategy.js`

```mermaid
classDiagram
class FareStrategy {
  +calculate()
}
class StandardFareStrategy
class SurgeFareStrategy
class FareCalculator
FareStrategy <|-- StandardFareStrategy
FareStrategy <|-- SurgeFareStrategy
FareCalculator --> FareStrategy
```

### 4. Factory Method — Reports
**Problem:** Different report generators should be created through one common API.

**File:** `lib/patterns/report/ReportFactory.js`

```mermaid
classDiagram
class ReportFactory {
  +create(type, rows)
}
class DailyRideReport
class RevenueReport
class DriverPerformanceReport
ReportFactory --> DailyRideReport
ReportFactory --> RevenueReport
ReportFactory --> DriverPerformanceReport
```

### 5. Observer — Dashboard Events
**Problem:** modules can publish status changes without tightly coupling subscribers.

**File:** `lib/patterns/observer/EventBus.js`

```mermaid
classDiagram
class EventBus {
  +subscribe(event,handler)
  +publish(event,payload)
}
class DashboardWidget
DashboardWidget --> EventBus : subscribes
```

### Extra: Adapter — Payment Gateways
**Problem:** bKash, Nagad and Stripe expose different APIs.

**File:** `lib/patterns/payment/PaymentGateway.js`

```mermaid
classDiagram
class PaymentGateway
class BkashAdapter
class NagadAdapter
class StripeAdapter
PaymentGateway <|-- BkashAdapter
PaymentGateway <|-- NagadAdapter
PaymentGateway <|-- StripeAdapter
```

## Testing
Run:
```bash
npm test
```

Coverage:
```bash
npm run test:coverage
```

Coverage threshold is configured at **50%** for statements, branches, functions and lines.

Tests include:
- `tests/fare.parameterized.test.js` — `test.each()` parameterized tests
- `tests/payment.mock.test.js` — mocked external gateway using `jest.fn()`
- `tests/reportFactory.test.js` — Factory Method tests

## Important security note
The SQL contains permissive demo RLS policies to make classroom testing easy. Do **not** use those policies for a real production ride-sharing service.
