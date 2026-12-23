// Industrial Solutions: one entry per application on /industrial-solutions/.
// text / paragraphs / applications: wording as on nrbindustrialbearings.com (one page per industry).
// `products` = bearing families recommended for that application (slugs from products.js).
//
// HOW THESE WERE CHECKED (Nov 2026):
//   [CAT]  = stated in NIBL's own dimensional catalogue (Rolling-Bearing-NIBL-dimensional-catalogue.pdf)
//   [STD]  = standard industry practice for this application, not stated in the NIBL catalogue
// Every list should still be confirmed by NIBL application engineering before launch.
//
// Photos: /public/images/solutions/<slug>.jpg (1400×875). Replace any file with your own photo of the same name.
// Source: Pexels (free for commercial use, no attribution required — pexels.com/license). Photo IDs:
//   textile 8246482 · renewable 18312457 · paper-pulp 11515346 · oil-gas 4883682 · power-generation 12270481
//   mining 6890378 · material-handling 29224595 · metals 8803230 · medical 13176452 · industrial-transmission 7568428
//   machine-tool 8956445 · industrial-electrical 34194564 · food-beverage 18631424 · factory-automation 34207359
//   fluid-machinery 35645884

export const solutions = [
  {
    slug: 'textile',
    name: 'Textile',
    text: "Machines operate in conditions that are dusty, wet and where chemicals are used in most processes. Contaminants can enter critical parts of the equipment and cause unexpected downtime in addition to extra costs. NRB Industrial Bearings can reduce these risks and ensure that machines run continuously and efficiently while giving the maximum output.",
    paragraphs: ["Machines operate in conditions that are dusty, wet and where chemicals are used in most processes. Contaminants can enter critical parts of the equipment and cause unexpected downtime in addition to extra costs. NRB Industrial Bearings can reduce these risks and ensure that machines run continuously and efficiently while giving the maximum output."],
    applications: ["Ginning machines", "Blowroom machines", "Carding engines", "Draw frames", "Combers", "Speed frames", "Ring frames", "Winders", "Two-for-one (TFI) twisters"],
    products: ['bottom-roller', 'self-aligning-ball', 'needle-roller', 'needle-bushes', 'deep-groove-ball'],
    // bottom-roller [CAT p.173: ring spinning & speed frames]; self-aligning-ball [CAT 7.3: vertical openers,
    // spinning & weaving machines]; needle-roller, needle-bushes, deep-groove-ball [STD]
  },
  {
    slug: 'renewable',
    name: 'Renewable',
    text: "Wind turbines are globally gaining popularity as alternative sources of energy. Wind turbines operate continuously in varied temperature conditions. Since these are located in remote areas where maintenance is not always possible, manufacturers need to ensure that maintenance costs are minimal while productivity is high. NRB Industrial’s product solutions help the industry by doing just that and increase profitability.",
    paragraphs: ["Wind turbines are globally gaining popularity as alternative sources of energy. Wind turbines operate continuously in varied temperature conditions. Since these are located in remote areas where maintenance is not always possible, manufacturers need to ensure that maintenance costs are minimal while productivity is high. NRB Industrial’s product solutions help the industry by doing just that and increase profitability."],
    applications: ["Wind Turbine Pitch & Yaw Bearings", "Wind Turbine Generator"],
    products: ['cylindrical-roller', 'spherical-roller', 'deep-groove-ball', 'housed-units'],
    // [STD] gearbox & generator bearings, housed units for solar trackers.
    // NOTE: main-shaft bearings of large wind turbines exceed NIBL's 460 mm max OD, so they are not claimed.
  },
  {
    slug: 'paper-pulp',
    name: 'Paper & Pulp',
    text: "Paper mills are continuously under pressure to make profits in the face of stringent government regulations pertaining to environment legislations. End users constantly seek ways of increasing uptime while lowering costs. NRB Industrial Bearings works with end-users to offer bearing solutions for the pulp & paper industry to increase productivity while keeping costs low.",
    paragraphs: ["Paper mills are continuously under pressure to make profits in the face of stringent government regulations pertaining to environment legislations. End users constantly seek ways of increasing uptime while lowering costs. NRB Industrial Bearings works with end-users to offer bearing solutions for the pulp & paper industry to increase productivity while keeping costs low."],
    applications: ["Refiners", "Pulpers", "Debarking Drums", "Chippers", "Screw Presses", "Screens"],
    products: ['spherical-roller', 'cylindrical-roller', 'housed-units'],
    // cylindrical-roller [CAT 7.1: calender rolls of paper-making machines]; [CAT fits table: paper dryers];
    // spherical-roller, housed-units [STD]
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas',
    text: "The global demand for power will increase ten fold in the next decade. To cater to this rising demand, power plants are constantly seeking ways to increase reliability and efficiency, while reducing costs while complying with stringent government regulations. NRB Industrial’s Bearings helps do just that while keeping costs low.",
    paragraphs: ["The global demand for power will increase ten fold in the next decade. To cater to this rising demand, power plants are constantly seeking ways to increase reliability and efficiency, while reducing costs while complying with stringent government regulations. NRB Industrial’s Bearings helps do just that while keeping costs low."],
    applications: ["Gas Turbines", "Steam Turbines", "Air pre-heaters", "Electrostatic precipitators", "Alternators"],
    products: ['cylindrical-roller', 'spherical-roller', 'angular-contact-ball', 'deep-groove-ball'],
    // angular-contact-ball [CAT fits table: high-speed centrifugal compressors]; others [STD]
  },
  {
    slug: 'power-generation',
    name: 'Power Generation',
    text: "The global demand for power will increase ten fold in the next decade. To cater to this rising demand, power plants are constantly seeking ways to increase reliability and efficiency, while reducing costs while complying with stringent government regulations. NRB Industrial’s Bearings helps do just that while keeping costs low.",
    paragraphs: ["The global demand for power will increase ten fold in the next decade. To cater to this rising demand, power plants are constantly seeking ways to increase reliability and efficiency, while reducing costs while complying with stringent government regulations. NRB Industrial’s Bearings helps do just that while keeping costs low."],
    applications: ["Gas Turbines", "Steam Turbines", "Air pre-heaters", "Electrostatic precipitators", "Alternators"],
    products: ['cylindrical-roller', 'spherical-roller', 'deep-groove-ball', 'angular-contact-ball'],
    // [CAT fits table: turbines, motors, pumps]; [STD]
  },
  {
    slug: 'mining',
    name: 'Mining & Mineral Processing',
    text: "Cement plants and mines operate under the toughest of conditions; heavy loads, extreme temperatures, high levels of contamination, and more. Most mines are in remote locations and unplanned downtime increases the possibilities of incurring high, unexpected expenditure, increasing an equipment’s lifecycle costs. NRB Industrial works with the mining industry to deliver reliable solutions that increase productivity while decreasing downtime and maintenance costs.",
    paragraphs: ["Cement plants and mines operate under the toughest of conditions; heavy loads, extreme temperatures, high levels of contamination, and more. Most mines are in remote locations and unplanned downtime increases the possibilities of incurring high, unexpected expenditure, increasing an equipment’s lifecycle costs. NRB Industrial works with the mining industry to deliver reliable solutions that increase productivity while decreasing downtime and maintenance costs."],
    applications: ["Vibrating screens", "Crushers", "Mills", "Drills", "Drag Lines"],
    products: ['spherical-roller', 'cylindrical-roller', 'housed-units'],
    // [CAT Table 1.1 & fits table: crushers, vibrating screens, conveyor rollers]
  },
  {
    slug: 'material-handling',
    name: 'Material Handling',
    text: "The material handling industry forms a vital part of today’s industry, moving goods effectively to their destination at the best possible cost. In process industries, equipments need to run continuously often in mostly contaminated environments. Any downtime can create an enormous dent in profits. NRB Industrial works with machine manufacturers that help them increase uptime while reducing costs.",
    paragraphs: ["The material handling industry forms a vital part of today’s industry, moving goods effectively to their destination at the best possible cost. In process industries, equipments need to run continuously often in mostly contaminated environments. Any downtime can create an enormous dent in profits. NRB Industrial works with machine manufacturers that help them increase uptime while reducing costs."],
    applications: ["Cranes & Hoists", "Escalators & Elevators", "Conveyors", "Forklifts"],
    products: ['spherical-roller', 'cylindrical-roller', 'housed-units', 'deep-groove-ball', 'cam-follower-stud'],
    // spherical/cylindrical [CAT 7.2: wheels for overhead travelling cranes]; housed-units [CAT: YTU take-up units
    // for conveyors]; deep-groove-ball [CAT fits table: conveyor rollers]; cam-follower-stud [STD: forklift mast rollers]
  },
  {
    slug: 'metals',
    name: 'Metals',
    text: "Steel and metal mills operate under extremely harsh temperatures; humidity levels, loads, and heavy contamination. These conditions reduce the life of equipment, making these prone to failure. NRB Industrial Bearings helps the industry with its solutions that reduce the cost of maintenance and increase productivity of these equipments.",
    paragraphs: ["Steel and metal mills operate under extremely harsh temperatures; humidity levels, loads, and heavy contamination. These conditions reduce the life of equipment, making these prone to failure. NRB Industrial Bearings helps the industry with its solutions that reduce the cost of maintenance and increase productivity of these equipments."],
    applications: ["Rolling Mills", "Mill Stands", "Idlers", "Gearboxes", "Casters"],
    products: ['spherical-roller', 'cylindrical-roller', 'deep-groove-ball'],
    // [CAT 7.1 & 7.2: table rollers for steel mills; Table 1.1: rolling mills]
  },
  {
    slug: 'medical',
    name: 'Medical',
    text: "Advances in medical technology call for faster, smoother, accurate and reliable operations keeping patient comfort in mind. Hospitals need to use equipments frequently while keeping maintenance costs low. NRB Industrial Bearings can help. We help manufacturers and end-users maintain their equipment to give increased profitability.",
    paragraphs: ["Advances in medical technology call for faster, smoother, accurate and reliable operations keeping patient comfort in mind. Hospitals need to use equipments frequently while keeping maintenance costs low. NRB Industrial Bearings can help. We help manufacturers and end-users maintain their equipment to give increased profitability."],
    applications: ["Electric Motors", "Circuit breakers", "Switch gear", "Standard x-ray applications."],
    products: ['deep-groove-ball', 'needle-roller'],
    // [STD] — LOW CONFIDENCE: confirm with NIBL which products actually go into X-ray / imaging equipment.
  },
  {
    slug: 'industrial-transmission',
    name: 'Industrial Transmission',
    text: "Gearboxes are used in an array of applications. Due to increased competition, manufacturers are always improvising the design of geared motors and looking for ways to lower the cost of production without impacting performance. NRB Industrial’s bearings works with equipment manufacturers to build gearboxes that optimize output.",
    paragraphs: ["Gearboxes are used in an array of applications. Due to increased competition, manufacturers are always improvising the design of geared motors and looking for ways to lower the cost of production without impacting performance. NRB Industrial’s bearings works with equipment manufacturers to build gearboxes that optimize output."],
    applications: ["Helical & Bevel gearboxes", "Customized gearboxes", "Planetary gearboxes"],
    products: ['cylindrical-roller', 'spherical-roller', 'taper-roller', 'angular-contact-ball', 'needle-roller'],
    // [CAT 7.2/7.3: speed reducers, worm gear reducers, reduction gears]; needle-roller [STD]
  },
  {
    slug: 'machine-tool',
    name: 'Machine Tool',
    text: "Today, almost every industry uses equipment manufactured by the machine tool manufacturers. To meet the demands of the industry, these manufacturers have to design reliable machines that ensure both; precision and low maintenance for end-users. NRB Industrial’s product solutions can help the machine tool industry reduce the total cost of ownership while keeping efficiency high.",
    paragraphs: ["Today, almost every industry uses equipment manufactured by the machine tool manufacturers. To meet the demands of the industry, these manufacturers have to design reliable machines that ensure both; precision and low maintenance for end-users. NRB Industrial’s product solutions can help the machine tool industry reduce the total cost of ownership while keeping efficiency high."],
    applications: ["Gearboxes in machine tool applications"],
    products: ['angular-contact-ball', 'cylindrical-roller', 'combined', 'needle-roller-thrust', 'cam-follower-stud'],
    // angular-contact-ball [CAT: machine tool spindles]; cylindrical-roller [CAT fits table: machine tool main
    // spindle]; combined, needle-roller-thrust, cam-follower-stud [STD]
  },
  {
    slug: 'industrial-electrical',
    name: 'Industrial Electrical',
    text: "In industrial applications, achieving the maximum from your equipment while keeping maintenance costs low. Most of these equipments, like electric motors, are used in contaminated environments that increase the risk of downtime. NRB Industrial Bearings offers solutions that help keep uptime high while keeping costs low.",
    paragraphs: ["In industrial applications, achieving the maximum from your equipment while keeping maintenance costs low. Most of these equipments, like electric motors, are used in contaminated environments that increase the risk of downtime. NRB Industrial Bearings offers solutions that help keep uptime high while keeping costs low."],
    applications: ["Electric Motors", "Circuit breakers", "Switch gear", "Standard x-ray applications."],
    products: ['deep-groove-ball', 'cylindrical-roller', 'angular-contact-ball', 'magneto'],
    // [CAT 7.1–7.3: electric motors, traction motors, vertical electric motors]; magneto [STD: small motors]
  },
  {
    slug: 'food-beverage',
    name: 'Food & Beverage',
    text: "Extreme temperatures, high contamination and moist environments, and hazardous processes make the processes in the food and beverage industry challenging. NRB Industrial Bearing’s product solutions for this industry help increase productivity while keeping costs low.",
    paragraphs: ["Extreme temperatures, high contamination and moist environments, and hazardous processes make the processes in the food and beverage industry challenging. NRB Industrial Bearing’s product solutions for this industry help increase productivity while keeping costs low."],
    applications: ["Bottling Machines", "Packaging Machines"],
    products: ['housed-units', 'deep-groove-ball', 'cam-follower-stud'],
    // [STD]
  },
  {
    slug: 'factory-automation',
    name: 'Factory Automation',
    text: "Manufacturers globally want to increase productivity at lower costs to remain competitive. Automated systems and robotics are helping them achieve just this. NRB Industrial provides efficient solutions that serve the needs of various industries, giving them increased flexibility, higher profits and better quality control.",
    paragraphs: ["Manufacturers globally want to increase productivity at lower costs to remain competitive. Automated systems and robotics are helping them achieve just this. NRB Industrial provides efficient solutions that serve the needs of various industries, giving them increased flexibility, higher profits and better quality control."],
    applications: ["Robotic handling equipment"],
    products: ['cam-follower-stud', 'cam-follower-yoke', 'needle-roller', 'combined', 'needle-bushes'],
    // [STD]
  },
  {
    slug: 'fluid-machinery',
    name: 'Fluid Machinery',
    text: "Manufacturers continuously look for ways to reduce costs while maintaining the efficiency of their equipments. Water treatment and supply depend on reliable pumping applications. Get the most out of your pumps by using NRB Industrial Bearings.",
    paragraphs: ["Manufacturers continuously look for ways to reduce costs while maintaining the efficiency of their equipments. Water treatment and supply depend on reliable pumping applications. Get the most out of your pumps by using NRB Industrial Bearings.", "Oil & Gas Pumps: The oil and gas industry have the most critical processes and even the smallest of malfunctions prove to have costly impacts on profits. By using NRB Industrial Bearings, manufacturers can reduce downtime and increase the reliability of their equipment.", "Mineral Fluid Pumps: In cement plants, mines and power plants, pumps perform critical processes in tough conditions. Maintaining uptime in these remote areas is an on-going challenge for manufacturers. By using NRB Industrial Bearings, manufacturers can increase the reliability of their equipment while keeping costs low.", "Industrial Fans: Bearings in industrial fans operate at high speeds and relatively light radial loads. They may also operate in extreme temperatures in remote locations. Airflow is used to transport material. Over time, materials build up on the impeller and eventually lead to reduced fan uptime. Applications : FD Fans, ID Fans, Blowers, HVAC, Axial Flow Fans", "Industrial compressors: Compressors run in harsh operating conditions mostly high levels of contamination and extreme temperatures. Rising global demand and competition are driving manufacturers and end-users to reduce costs while maintaining production levels. NRB Industrial Bearings can help with its range of product solutions specifically for compressors. Applications: Air Separation Plants"],
    applications: ["Water & waste water pumps", "Oil & Gas Pumps", "Mineral Fluid Pumps", "Industrial Fans"],
    products: ['deep-groove-ball', 'angular-contact-ball', 'cylindrical-roller', 'self-aligning-ball'],
    // [CAT 7.1–7.3: blowers, double-suction volute pumps, small pumps; fits table: compressors]; self-aligning [STD: fans]
  },
];

export const solutionImage = (s) => `/images/solutions/${s.slug}.jpg`;
