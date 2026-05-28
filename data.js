// Sourced from Grab Vietnam (grab.com/vn/en/express), Grab Holdings FY2024 results,
// ITDP Indonesia 2025 study on Vietnamese two-wheeler last-mile delivery,
// VnExpress driver interviews, and Fulcrum/ISEAS reporting on app-based labor.
// Snapshot pulled 2026-05-28.

export const FACTS = {
  founded: '2015',
  parent: 'Grab Holdings (NASDAQ: GRAB), HQ Singapore',
  vietnamLaunch: '2014 (ride-hail) / 2015 (Express)',
  driverPartnersVN: '~300,000',
  primaryVehicle: 'Motorbike (xe máy). Bicycles used for short, light, eco trips.',
  cities: 'Concentrated in HCMC, Hanoi, Da Nang, Hai Phong, Can Tho. Limited rural coverage.',
  pickupFee: '6,000 VND (~$0.24)',
  maxWeight: '24 kg',
  maxDimension: '60 cm per side',
  insurance: 'Up to 10× delivery fee or 3,000,000 VND (~$118), whichever lower',
};

export const FINANCIALS = [
  { label: 'Grab Holdings FY2024 revenue', value: '$2.797B', delta: '+19% YoY' },
  { label: 'Deliveries segment FY2024 revenue', value: '$1.493B', delta: '+14% YoY' },
  { label: 'Deliveries segment share of total', value: '53.4%', delta: 'largest segment' },
  { label: 'Deliveries GMV FY2024', value: '~$12.4B', delta: '+13% YoY' },
  { label: 'Q4 2024 Deliveries revenue', value: '$407M', delta: 'all-time high' },
  { label: 'Advertising revenue FY2024', value: '$176M', delta: '+60% YoY' },
  { label: 'First profitable full year', value: '2025', delta: '~$200M net' },
];

export const TIMELINE = [
  { year: '2012', event: 'MyTeksi (later Grab) launches in Kuala Lumpur as a taxi-hailing app.' },
  { year: '2014', event: 'Grab enters Vietnam with GrabTaxi, then GrabBike. Motorbike-first from day one.' },
  { year: '2015', event: 'GrabExpress launches in Vietnam. Same-day parcels piggybacking on the GrabBike fleet.' },
  { year: '2018', event: 'Grab acquires Uber Southeast Asia. Express expands to merchant integrations with Lazada and Shopee.' },
  { year: '2019', event: 'Driver tax dispute in HCMC: hundreds strike against contractor classification.' },
  { year: '2021', event: 'Grab lists on NASDAQ via SPAC at peak ~$40B valuation.' },
  { year: '2023', event: 'First on-demand brand in VN to onboard drivers with disabilities at a 5% commission (vs. standard 20%).' },
  { year: '2024', event: 'Inter-city Express partnership with Ninja Van. Deliveries hits $1.49B annual revenue.' },
  { year: '2025', event: 'Grab Holdings posts first full-year profit (~$200M net).' },
];

export const HOW_IT_WORKS = [
  {
    n: '01',
    title: 'Sender opens the Grab app',
    body: 'In the Vietnam version of the app, the user taps the Delivery tile. Pickup and drop-off addresses go in. Grab quotes a fixed fare upfront, no surge surprise. Cash or GrabPay/Moca wallet.',
  },
  {
    n: '02',
    title: 'Algorithm dispatches the nearest rider',
    body: 'Grab\'s matching engine (90%+ AI-dispatched company-wide) finds the closest available driver-partner. Most are on a motorbike (xe máy); for short-distance light trips some ride bicycles. The driver sees the offer, accepts, and routes to pickup.',
  },
  {
    n: '03',
    title: 'Pickup, photo, and route',
    body: 'Driver verifies the parcel against the in-app description, snaps a photo for the chain of custody, and rides. Sender and recipient track the bike on a live map. GrabChat with auto-translation handles communication.',
  },
  {
    n: '04',
    title: 'Drop-off and confirmation',
    body: 'Driver calls up to three times in 15-minute intervals if the recipient is unreachable. On successful drop, the recipient confirms; if not, the parcel returns to sender. Insurance covers up to 10× delivery fee or 3M VND.',
  },
];

export const SERVICE_TIERS = [
  {
    tier: 'Instant — Bike',
    vehicle: 'Bicycle',
    eta: '~30–60 min',
    range: 'Short, in-district',
    notes: 'Small, light items. Lower carbon footprint. Niche tier; motorbike is the default in Vietnam.',
    color: 'mint',
  },
  {
    tier: 'Instant — Motorbike',
    vehicle: 'Motorbike (xe máy)',
    eta: '~15–60 min',
    range: 'Within-city',
    notes: 'The workhorse. Insulated bag option for food/perishables.',
    color: 'yellow',
  },
  {
    tier: 'Multi-Stop',
    vehicle: 'Motorbike',
    eta: 'Same-day',
    range: 'Within-city',
    notes: 'One pickup, multiple drop-offs in priority order. For small merchants.',
    color: 'pink',
  },
  {
    tier: 'Inter-City (Ninja Van)',
    vehicle: 'Van + line-haul',
    eta: '~5 working days',
    range: 'Anywhere in Vietnam',
    notes: 'HCMC origin only. Cash-on-delivery at pickup. Launched 2024.',
    color: 'blue',
  },
];

export const DRIVER_PATH = [
  { step: 'Eligibility', detail: 'Age 18–60. Vietnamese ID. Valid A1 motorbike license (or no license for the bicycle tier). Smartphone with the Grab Driver app.' },
  { step: 'Vehicle check', detail: 'Driver supplies their own bike. Vehicle registration (đăng ký xe) and a clean roadworthiness photo are uploaded.' },
  { step: 'Background screening', detail: 'Criminal record check (lý lịch tư pháp) plus a brief in-person or video onboarding session.' },
  { step: 'Training', detail: 'Online modules on app usage, customer service, safety, and the GrabExpress code of conduct. ~2–4 hours.' },
  { step: 'Gear & activation', detail: 'Driver buys (or is loaned) the green Grab jacket and helmet. Account goes live; first jobs typically appear within 24 hours.' },
  { step: 'Earn', detail: 'Drivers keep ~80% of fare. Grab\'s commission is 20% (5% for drivers with disabilities). Personal accident insurance included; health insurance is not standard.' },
];

export const ECONOMICS = {
  takeRate: '20% (standard) · 5% (drivers with disabilities)',
  topEarners: '13M VND/month (~$520) — full-time, peak season, HCMC',
  median: '5.5M VND/month (~$220) — VnExpress driver interview, 2024',
  costs: 'Fuel, phone data, bike maintenance, helmet, jacket — all on the driver',
  classification: 'Independent contractor (disputed; MOLISA and VGCL officials have argued they are de facto employees)',
};

export const DELIVERY_SPEED = [
  { metric: 'Same-city instant', value: '15–60 min', detail: 'Typical for ≤5 km. Hanoi/HCMC traffic is the bottleneck, not the dispatch.' },
  { metric: 'Same-city scheduled', value: '~4 hours', detail: 'Batched with other parcels along the same route. Cheaper.' },
  { metric: 'Inter-city (Ninja Van)', value: '~5 working days', detail: 'Pickup next-day, line-haul, last-mile.' },
  { metric: 'Pickup confirmation calls', value: '3 attempts × 15 min', detail: 'Then return-to-sender.' },
];

export const COMPETITION = [
  { name: 'Ahamove', share: 'Strong #2 in B2B/merchant logistics. Vietnamese-founded, Hanoi/HCMC.' },
  { name: 'ShopeeFood / Shopee Express', share: 'Captive volume from the Shopee marketplace.' },
  { name: 'Be (beExpress)', share: 'Vietnamese super-app challenger; growing share in tier-1 cities.' },
  { name: 'Gojek Vietnam', share: 'Exited Vietnam in September 2024.' },
  { name: 'Xanh SM', share: 'VinFast-backed EV ride-hail; logistics arm still nascent but well-capitalized.' },
];

export const TENSIONS = [
  {
    title: 'Contractor vs. employee',
    body: 'Drivers are classified as independent contractors but are dispatched, dressed, priced, and disciplined like employees. Vietnam\'s MOLISA has publicly pressured Grab on the gap. A 2019 HCMC strike over a 60,000 VND/day tax surcharge made the issue national news.',
  },
  {
    title: 'No default health insurance',
    body: 'Grab provides personal accident insurance but does not buy health insurance for most drivers. ShopeeFood and beExpress are the only two delivery brands in Vietnam that buy health insurance, and only for high-mileage performers.',
  },
  {
    title: 'Income compression',
    body: 'A 2024 VnExpress reader essay describes a business graduate netting ~5.5M VND/month after costs — below an entry-level office salary. The early-day VND13M peak earnings are no longer typical as the driver pool grows.',
  },
  {
    title: 'Rural coverage gap',
    body: 'GrabExpress is dense in HCMC and Hanoi, thin in the Mekong Delta and Central Highlands. Inter-city Ninja Van partnership (2024) is the patch.',
  },
];

export const SOURCES = [
  { label: 'Grab Vietnam — Express service page', url: 'https://www.grab.com/vn/en/express' },
  { label: 'Grab Vietnam — Inter-city (Ninja Van)', url: 'https://www.grab.com/vn/en/express/ninjavan' },
  { label: 'Grab Holdings FY2024 results', url: 'https://investors.grab.com/news-and-events/news-details/2025/Grab-Reports-Fourth-Quarter-and-Full-Year-2024-Results-2025-v9rBPVmWY5/default.aspx' },
  { label: 'ITDP Indonesia 2025: Two-wheeler last-mile delivery in Vietnam (PDF)', url: 'https://itdp-indonesia.org/wp-content/uploads/2025/08/Background-study-on-Two-wheeler-Last-Mile-Delivery-Services-toward-Inclusive-Low-carbon-Transport-Transformation-in-Vietnam.pdf' },
  { label: 'Fulcrum / ISEAS — App-based drivers in Vietnam', url: 'https://fulcrum.sg/app-based-drivers-in-vietnam-more-workers-than-contractors' },
  { label: 'VnExpress driver income essay (2024)', url: 'https://e.vnexpress.net/news/tech/i-make-just-220-a-month-as-ride-hailing-driver-5-years-after-graduating-with-business-degree-4962705.html' },
  { label: 'Macrotrends — Grab Holdings revenue', url: 'https://www.macrotrends.net/stocks/charts/GRAB/grab-holdings/revenue' },
];
