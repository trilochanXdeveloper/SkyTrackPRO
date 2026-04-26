-- =============================================
-- SkyTrack Pro - Seed Data
-- =============================================

-- Default Admin User (password: Admin@123)
INSERT IGNORE INTO users (full_name, email, password, role, is_active, created_at)
VALUES ('Admin User', 'admin@skytrackpro.com', '$2a$10$EqKcp1WFKs2a4vOm/W1SRe0GN1/VGxHg6n4Y5L7x.oLfB5S1NxKZG', 'ADMIN', true, NOW());

-- Default Test User (password: User@123)
INSERT IGNORE INTO users (full_name, email, password, role, is_active, created_at)
VALUES ('Test User', 'user@skytrackpro.com', '$2a$10$EqKcp1WFKs2a4vOm/W1SRe0GN1/VGxHg6n4Y5L7x.oLfB5S1NxKZG', 'USER', true, NOW());

-- =============================================
-- Airports
-- =============================================
INSERT IGNORE INTO airports (iata_code, icao_code, name, city, country, latitude, longitude, runways, timezone, elevation_ft, airport_type) VALUES
('JFK', 'KJFK', 'John F. Kennedy International Airport', 'New York', 'United States', 40.6413, -73.7781, 4, 'America/New_York', 13, 'International'),
('LHR', 'EGLL', 'London Heathrow Airport', 'London', 'United Kingdom', 51.4700, -0.4543, 2, 'Europe/London', 83, 'International'),
('DXB', 'OMDB', 'Dubai International Airport', 'Dubai', 'United Arab Emirates', 25.2532, 55.3657, 2, 'Asia/Dubai', 62, 'International'),
('CDG', 'LFPG', 'Charles de Gaulle Airport', 'Paris', 'France', 49.0097, 2.5479, 4, 'Europe/Paris', 392, 'International'),
('NRT', 'RJAA', 'Narita International Airport', 'Tokyo', 'Japan', 35.7647, 140.3864, 2, 'Asia/Tokyo', 141, 'International'),
('SIN', 'WSSS', 'Singapore Changi Airport', 'Singapore', 'Singapore', 1.3644, 103.9915, 2, 'Asia/Singapore', 22, 'International'),
('FRA', 'EDDF', 'Frankfurt Airport', 'Frankfurt', 'Germany', 50.0379, 8.5622, 4, 'Europe/Berlin', 364, 'International'),
('HKG', 'VHHH', 'Hong Kong International Airport', 'Hong Kong', 'Hong Kong', 22.3080, 113.9185, 2, 'Asia/Hong_Kong', 28, 'International'),
('LAX', 'KLAX', 'Los Angeles International Airport', 'Los Angeles', 'United States', 33.9416, -118.4085, 4, 'America/Los_Angeles', 125, 'International'),
('ORD', 'KORD', 'O''Hare International Airport', 'Chicago', 'United States', 41.9742, -87.9073, 8, 'America/Chicago', 672, 'International'),
('AMS', 'EHAM', 'Amsterdam Schiphol Airport', 'Amsterdam', 'Netherlands', 52.3105, 4.7683, 6, 'Europe/Amsterdam', -11, 'International'),
('IST', 'LTFM', 'Istanbul Airport', 'Istanbul', 'Turkey', 41.2608, 28.7418, 5, 'Europe/Istanbul', 325, 'International'),
('ICN', 'RKSI', 'Incheon International Airport', 'Seoul', 'South Korea', 37.4602, 126.4407, 4, 'Asia/Seoul', 23, 'International'),
('BOM', 'VABB', 'Chhatrapati Shivaji Maharaj International Airport', 'Mumbai', 'India', 19.0896, 72.8656, 2, 'Asia/Kolkata', 39, 'International'),
('DEL', 'VIDP', 'Indira Gandhi International Airport', 'New Delhi', 'India', 28.5562, 77.1000, 3, 'Asia/Kolkata', 777, 'International'),
('SYD', 'YSSY', 'Sydney Kingsford Smith Airport', 'Sydney', 'Australia', -33.9461, 151.1772, 3, 'Australia/Sydney', 21, 'International'),
('PVG', 'ZSPD', 'Shanghai Pudong International Airport', 'Shanghai', 'China', 31.1443, 121.8083, 5, 'Asia/Shanghai', 13, 'International'),
('ATL', 'KATL', 'Hartsfield-Jackson Atlanta International Airport', 'Atlanta', 'United States', 33.6407, -84.4277, 5, 'America/New_York', 1026, 'International'),
('DFW', 'KDFW', 'Dallas/Fort Worth International Airport', 'Dallas', 'United States', 32.8998, -97.0403, 7, 'America/Chicago', 607, 'International'),
('MAD', 'LEMD', 'Adolfo Suárez Madrid–Barajas Airport', 'Madrid', 'Spain', 40.4983, -3.5676, 4, 'Europe/Madrid', 2000, 'International'),
('MUC', 'EDDM', 'Munich Airport', 'Munich', 'Germany', 48.3537, 11.7750, 2, 'Europe/Berlin', 1487, 'International'),
('YYZ', 'CYYZ', 'Toronto Pearson International Airport', 'Toronto', 'Canada', 43.6777, -79.6248, 5, 'America/Toronto', 569, 'International'),
('BCN', 'LEBL', 'Barcelona–El Prat Airport', 'Barcelona', 'Spain', 41.2971, 2.0785, 3, 'Europe/Madrid', 12, 'International'),
('SFO', 'KSFO', 'San Francisco International Airport', 'San Francisco', 'United States', 37.6213, -122.3790, 4, 'America/Los_Angeles', 13, 'International'),
('DUB', 'EIDW', 'Dublin Airport', 'Dublin', 'Ireland', 53.4213, -6.2701, 2, 'Europe/Dublin', 242, 'International'),
('DOH', 'OTHH', 'Hamad International Airport', 'Doha', 'Qatar', 25.2731, 51.6081, 2, 'Asia/Qatar', 13, 'International'),
('VIE', 'LOWW', 'Vienna International Airport', 'Vienna', 'Austria', 48.1103, 16.5697, 2, 'Europe/Vienna', 600, 'International'),
('ZRH', 'LSZH', 'Zurich Airport', 'Zurich', 'Switzerland', 47.4647, 8.5492, 3, 'Europe/Zurich', 1416, 'International'),
('MIA', 'KMIA', 'Miami International Airport', 'Miami', 'United States', 25.7959, -80.2870, 4, 'America/New_York', 8, 'International'),
('SEA', 'KSEA', 'Seattle-Tacoma International Airport', 'Seattle', 'United States', 47.4502, -122.3088, 3, 'America/Los_Angeles', 433, 'International'),
('ADD', 'HAAB', 'Addis Ababa Bole International Airport', 'Addis Ababa', 'Ethiopia', 8.9779, 38.7993, 2, 'Africa/Addis_Ababa', 7625, 'International'),
('HND', 'RJTT', 'Tokyo Haneda Airport', 'Tokyo', 'Japan', 35.5494, 139.7798, 4, 'Asia/Tokyo', 35, 'International'),
('JNB', 'FAOR', 'O.R. Tambo International Airport', 'Johannesburg', 'South Africa', -26.1392, 28.2460, 2, 'Africa/Johannesburg', 5558, 'International'),
('MEL', 'YMML', 'Melbourne Airport', 'Melbourne', 'Australia', -37.6733, 144.8433, 2, 'Australia/Melbourne', 434, 'International'),
('GRU', 'SBGR', 'São Paulo–Guarulhos International Airport', 'São Paulo', 'Brazil', -23.4356, -46.4731, 2, 'America/Sao_Paulo', 2459, 'International'),
('YVR', 'CYVR', 'Vancouver International Airport', 'Vancouver', 'Canada', 49.1967, -123.1815, 3, 'America/Vancouver', 14, 'International'),
('BKK', 'VTBS', 'Suvarnabhumi Airport', 'Bangkok', 'Thailand', 13.6900, 100.7501, 2, 'Asia/Bangkok', 5, 'International'),
('CAN', 'ZGGG', 'Guangzhou Baiyun International Airport', 'Guangzhou', 'China', 23.3924, 113.2988, 3, 'Asia/Shanghai', 49, 'International'),
('LIS', 'LPPT', 'Lisbon Airport', 'Lisbon', 'Portugal', 38.7742, -9.1342, 2, 'Europe/Lisbon', 374, 'International'),
('ATH', 'LGAV', 'Athens International Airport', 'Athens', 'Greece', 37.9364, 23.9445, 2, 'Europe/Athens', 308, 'International'),
('BOS', 'KBOS', 'Boston Logan International Airport', 'Boston', 'United States', 42.3656, -71.0096, 6, 'America/New_York', 20, 'International'),
('LAS', 'KLAS', 'Harry Reid International Airport', 'Las Vegas', 'United States', 36.0840, -115.1537, 4, 'America/Los_Angeles', 2181, 'International'),
('BOG', 'SKBO', 'El Dorado International Airport', 'Bogotá', 'Colombia', 4.7016, -74.1469, 2, 'America/Bogota', 8361, 'International'),
('FLL', 'KFLL', 'Fort Lauderdale–Hollywood International Airport', 'Fort Lauderdale', 'United States', 26.0726, -80.1527, 2, 'America/New_York', 9, 'International'),
('CGN', 'EDDK', 'Cologne Bonn Airport', 'Cologne', 'Germany', 50.8659, 7.1427, 3, 'Europe/Berlin', 302, 'International'),
('PMI', 'LEPA', 'Palma de Mallorca Airport', 'Palma de Mallorca', 'Spain', 39.5517, 2.7388, 2, 'Europe/Madrid', 27, 'International'),
('LGW', 'EGKK', 'London Gatwick Airport', 'London', 'United Kingdom', 51.1537, -0.1821, 2, 'Europe/London', 202, 'International'),
('GVA', 'LSGG', 'Geneva Airport', 'Geneva', 'Switzerland', 46.2381, 6.1089, 2, 'Europe/Zurich', 1411, 'International'),
('DAL', 'KDAL', 'Dallas Love Field', 'Dallas', 'United States', 32.8471, -96.8518, 3, 'America/Chicago', 487, 'Domestic');

-- =============================================
-- Airlines
-- =============================================
INSERT IGNORE INTO airlines (iata_code, icao_code, name, country, callsign_prefix, logo_url, is_active) VALUES
('AA', 'AAL', 'American Airlines', 'United States', 'AAL', 'https://logo.clearbit.com/aa.com', true),
('BA', 'BAW', 'British Airways', 'United Kingdom', 'BAW', 'https://logo.clearbit.com/britishairways.com', true),
('LH', 'DLH', 'Lufthansa', 'Germany', 'DLH', 'https://logo.clearbit.com/lufthansa.com', true),
('AF', 'AFR', 'Air France', 'France', 'AFR', 'https://logo.clearbit.com/airfrance.com', true),
('EK', 'UAE', 'Emirates', 'United Arab Emirates', 'UAE', 'https://logo.clearbit.com/emirates.com', true),
('QR', 'QTR', 'Qatar Airways', 'Qatar', 'QTR', 'https://logo.clearbit.com/qatarairways.com', true),
('SQ', 'SIA', 'Singapore Airlines', 'Singapore', 'SIA', 'https://logo.clearbit.com/singaporeair.com', true),
('CX', 'CPA', 'Cathay Pacific', 'Hong Kong', 'CPA', 'https://logo.clearbit.com/cathaypacific.com', true),
('QF', 'QFA', 'Qantas', 'Australia', 'QFA', 'https://logo.clearbit.com/qantas.com', true),
('UA', 'UAL', 'United Airlines', 'United States', 'UAL', 'https://logo.clearbit.com/united.com', true),
('DL', 'DAL', 'Delta Air Lines', 'United States', 'DAL', 'https://logo.clearbit.com/delta.com', true),
('LX', 'SWR', 'Swiss International Air Lines', 'Switzerland', 'SWR', 'https://logo.clearbit.com/swiss.com', true),
('KL', 'KLM', 'KLM Royal Dutch Airlines', 'Netherlands', 'KLM', 'https://logo.clearbit.com/klm.com', true),
('TK', 'THY', 'Turkish Airlines', 'Turkey', 'THY', 'https://logo.clearbit.com/turkishairlines.com', true),
('ET', 'ETH', 'Ethiopian Airlines', 'Ethiopia', 'ETH', 'https://logo.clearbit.com/ethiopianairlines.com', true),
('JL', 'JAL', 'Japan Airlines', 'Japan', 'JAL', 'https://logo.clearbit.com/jal.com', true),
('NH', 'ANA', 'All Nippon Airways', 'Japan', 'ANA', 'https://logo.clearbit.com/ana.co.jp', true),
('KE', 'KAL', 'Korean Air', 'South Korea', 'KAL', 'https://logo.clearbit.com/koreanair.com', true),
('AC', 'ACA', 'Air Canada', 'Canada', 'ACA', 'https://logo.clearbit.com/aircanada.com', true),
('FR', 'RYR', 'Ryanair', 'Ireland', 'RYR', 'https://logo.clearbit.com/ryanair.com', true),
('EI', 'EIN', 'Aer Lingus', 'Ireland', 'EIN', 'https://logo.clearbit.com/aerlingus.com', true),
('VS', 'VIR', 'Virgin Atlantic', 'United Kingdom', 'VIR', 'https://logo.clearbit.com/virginatlantic.com', true),
('IB', 'IBE', 'Iberia', 'Spain', 'IBE', 'https://logo.clearbit.com/iberia.com', true),
('TP', 'TAP', 'TAP Air Portugal', 'Portugal', 'TAP', 'https://logo.clearbit.com/flytap.com', true),
('MU', 'CES', 'China Eastern Airlines', 'China', 'CES', 'https://logo.clearbit.com/ceair.com', true),
('CZ', 'CSN', 'China Southern Airlines', 'China', 'CSN', 'https://logo.clearbit.com/csair.com', true),
('SA', 'SAA', 'South African Airways', 'South Africa', 'SAA', 'https://logo.clearbit.com/flysaa.com', true),
('OS', 'AUA', 'Austrian Airlines', 'Austria', 'AUA', 'https://logo.clearbit.com/austrian.com', true),
('EW', 'EWG', 'Eurowings', 'Germany', 'EWG', 'https://logo.clearbit.com/eurowings.com', true),
('WN', 'SWA', 'Southwest Airlines', 'United States', 'SWA', 'https://logo.clearbit.com/southwest.com', true),
('B6', 'JBU', 'JetBlue Airways', 'United States', 'JBU', 'https://logo.clearbit.com/jetblue.com', true),
('U2', 'EZY', 'easyJet', 'United Kingdom', 'EZY', 'https://logo.clearbit.com/easyjet.com', true);
