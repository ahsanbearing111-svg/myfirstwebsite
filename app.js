// Sana Bearing Center B2B Application Controller

// ==========================================
// 1. Static B2B Product Database
// ==========================================
const PRODUCTS = [
  // BEARINGS
  {
    id: 'bearings-uc',
    name: 'UC Harvester Bearings',
    category: 'bearings',
    badge: 'Best Seller',
    desc: 'Heavy-duty insert ball bearings featuring spherical outer rings and secure locking mechanisms. Designed specifically to handle misalignments in agricultural machinery.',
    specs: {
      'Bore Diameter': '25 mm - 60 mm',
      'Material': 'High-Carbon Chrome Steel (GCr15)',
      'Seal Type': 'Dual-lip NBR seal with steel slinger',
      'Load Rating': 'Dynamic: 14 kN - 48 kN',
      'Lubrication': 'Pre-filled Lithium Grease'
    },
    features: ['High misalignment compensation', 'Dual sealing protects from mud and straw', 'Available with eccentric locking collars'],
    apps: ['Combine Harvesters', 'Threshers', 'Combine Reapers']
  },
  {
    id: 'bearings-ball',
    name: 'Deep Groove Ball Roller Bearings',
    category: 'bearings',
    badge: 'Premium',
    desc: 'Precision roller bearings optimized for radial and axial load capacity. Extremely low friction design suitable for high-speed operation.',
    specs: {
      'Bore range': '10 mm - 120 mm',
      'Precision Grade': 'ISO Class P6 / ABEC-3',
      'Clearance': 'C3 (Agricultural Clearance)',
      'Limiting Speed': '8,500 RPM - 15,000 RPM',
      'Cage Material': 'Pressed Steel'
    },
    features: ['Low heat generation', 'Whisper quiet running', 'Double shielded (2Z) or sealed (2RS) options'],
    apps: ['Electric Motors', 'Gearboxes', 'Pumps', 'Agricultural Conveyors']
  },
  {
    id: 'bearings-clutch',
    name: 'Industrial Clutch Release Bearings',
    category: 'bearings',
    badge: 'OEM Grade',
    desc: 'Clutch release bearings designed to withstand constant pressure and high speeds. Self-aligning features ensure smooth gear engagement.',
    specs: {
      'Outer Diameter': '45 mm - 85 mm',
      'Material': 'Premium Hardened Steel',
      'Operating Temp': '-30°C to +120°C',
      'Service Life': '150,000 Clutch cycles'
    },
    features: ['Self-aligning engineering', 'High thermal stability grease', 'Vibration-damping nylon retainers'],
    apps: ['Agricultural Tractors', 'Automotive Clutches', 'Harvester Drivetrains']
  },
  {
    id: 'bearings-taper',
    name: 'Taper Roller Bearings',
    category: 'bearings',
    badge: 'Heavy Duty',
    desc: 'Robust bearings optimized for managing heavy combined radial and axial thrust loads in high-load operating conditions.',
    specs: {
      'Design': 'Single-row tapered roller',
      'Steel Quality': 'Case-hardened bearing alloy steel',
      'Precision': 'Class P5 high precision',
      'Rating': 'Heavy-duty B2B rating'
    },
    features: ['High axial force tolerance', 'Separable cone and cup components', 'Long life under shock loads'],
    apps: ['Final Drive Axles', 'Wheel Hubs', 'Construction Earthmovers']
  },
  {
    id: 'bearings-harvester',
    name: 'Specialty Combined Harvester Bearings',
    category: 'bearings',
    badge: 'Agritech',
    desc: 'Hex-bore and square-bore bearings designed specifically for agricultural machinery shafts, providing exceptional resistance to sand, dust, and moisture.',
    specs: {
      'Shaft Fit': '1.0" - 1.5" Hex or Square',
      'Sealing': 'Triple lip heavy-duty contact seals',
      'Flange Type': '3-bolt or 4-bolt pressed steel flange'
    },
    features: ['Perfect torque transmission via hex shaft', 'Triple-barrier protection', 'Maintenance-free design'],
    apps: ['Combine Harvesters', 'Reaper Headers', 'Seed Drills']
  },
  {
    id: 'bearings-dac',
    name: 'DAC Automotive Hub Bearings',
    category: 'bearings',
    badge: 'High Precision',
    desc: 'Double-row angular contact ball bearings designed for automotive and heavy transport wheel hubs. Sealed and lubricated for life.',
    specs: {
      'Configuration': 'Double-row Angular Contact',
      'Seal': 'Double lip rubber seal (2RS)',
      'Pre-load': 'Factory adjusted internal clearance'
    },
    features: ['High load carrying capacity', 'Maintenance-free grease-packed', 'High stiffness'],
    apps: ['Automotive Front Axles', 'Utility Trailers', 'Light Transport Vehicles']
  },
  {
    id: 'bearings-wheel-hub',
    name: 'Industrial Wheel Hub Bearings',
    category: 'bearings',
    badge: 'Heavy Load',
    desc: 'Integrated wheel hub units designed for heavy industrial trailers and agricultural equipment. Minimizes assembly and installation errors.',
    specs: {
      'Integration': 'Bearing, hub, and seals integrated',
      'Mounting': 'Threaded flange mounting studs',
      'Corrosion Resistance': 'Zinc-plated external surfaces'
    },
    features: ['Pre-set preload for immediate installation', 'Excellent sealing integrity', 'Reduces downtimes'],
    apps: ['Agricultural Trolleys', 'Harvester Wheels', 'Heavy Trailers']
  },

  // HARVESTER PARTS
  {
    id: 'part-finger',
    name: 'Harvester Cutterbar Finger',
    category: 'harvester-parts',
    badge: 'Replacement',
    desc: 'Hardened cutter bar fingers engineered to guide crop stems directly to cutter blades. Perfect compatibility with top brands like John Deere, New Holland, and Kubota.',
    specs: {
      'Steel Grade': '65Mn Spring Steel / Forged Steel',
      'Hardness': 'HRC 52-58 (Induction hardened)',
      'Finish': 'Anti-rust black oxide or powder coating'
    },
    features: ['Superb wear resistance', 'Precise cutting gap configuration', 'Fits all major cutting systems'],
    apps: ['Combine Harvesters', 'Reaper Bars']
  },
  {
    id: 'part-rasp-bar',
    name: 'Combine Thresher Rasp Bar',
    category: 'harvester-parts',
    badge: 'Forged',
    desc: 'Heavy-duty rasp bars that ensure gentle yet thorough separation of grains from crops. Corrugated profile provides maximum threshing efficiency.',
    specs: {
      'Material': 'High-density forged structural steel',
      'Orientation': 'Left and Right hand matching pairs',
      'Weight Class': 'Perfect weight matching to prevent rotor vibration'
    },
    features: ['Symmetric rib design', 'Thick hardened wear zone', 'Balanced to prevent machine vibrations'],
    apps: ['Combine Threshing Rotors', 'Wheat Harvesters']
  },
  {
    id: 'part-wheel-axle',
    name: 'Harvester Main Wheel Axle',
    category: 'harvester-parts',
    badge: 'Heavy Duty',
    desc: 'Solid steel main wheel axles manufactured to bear the extreme weight of modern harvesters in uneven mud-logged agricultural fields.',
    specs: {
      'Material': '42CrMo Alloy Steel',
      'Processing': 'Quenched and Tempered for tough core strength',
      'Shaft Diameter': '60 mm - 90 mm'
    },
    features: ['High fatigue limit strength', 'Splines cut with high precision CNC', 'Corrosion-resistant oil coating'],
    apps: ['Harvester Wheel Assembly', 'Tractor Transmissions']
  },
  {
    id: 'part-final-drive',
    name: 'Final Drive Axle Shaft',
    category: 'harvester-parts',
    badge: 'Drivetrain',
    desc: 'Transmission-grade final drive axle shafts designed to transfer high-torque output from gearboxes to harvester tires or tracks.',
    specs: {
      'Torsional strength': 'Up to 12,000 N.m',
      'Spline Count': '24T / 28T precision splines',
      'Hardness depth': '3.5 mm induction hardening case depth'
    },
    features: ['Optimal torsion flexing prevents snapping', 'Mirror spline finish for clean gear contact', 'Fits directly into final drives'],
    apps: ['Agricultural Gearboxes', 'Kubota Crawler Harvesters']
  },
  {
    id: 'part-strip-cutter',
    name: 'Strip Cutter Pati (Blade Guide)',
    category: 'harvester-parts',
    badge: 'High Wear',
    desc: 'Premium quality spring steel strip cutter patis that support the reciprocating motion of blades and keep them aligned.',
    specs: {
      'Thickness': '4.5 mm - 6.0 mm',
      'Material': 'Hardened Spring Steel (50CrV4)',
      'Wear Resistance': 'Extended life treatment'
    },
    features: ['Perfect flatness tolerances', 'Flexible under bending forces', 'Reduces cutterbar friction'],
    apps: ['Cutterbar Alignment', 'Combine Harvesters']
  },
  {
    id: 'part-spindle-bush',
    name: 'Bronze Alloy Spindle Bushing',
    category: 'harvester-parts',
    badge: 'Bronze',
    desc: 'Self-lubricating bronze spindle bushes featuring graphite indentations for extreme pressure agricultural joints.',
    specs: {
      'Material': 'SAE 660 Bronze / CuSn8 alloy',
      'Internal Lubricant': 'Solid graphite plugs embedded',
      'Tolerance': 'ISO g6 precision fit'
    },
    features: ['Runs dry without constant greasing', 'High load capacity at low speeds', 'Excellent corrosion immunity'],
    apps: ['Pivot Joints', 'Steering Knuckles', 'Header Spindles']
  },
  {
    id: 'part-cutter-blade',
    name: 'Serrated Cutter Blade Section',
    category: 'harvester-parts',
    badge: 'Super Sharp',
    desc: 'Top-serrated cutter blades with self-sharpening design, ensuring clean cutting of thick crops without clogging.',
    specs: {
      'Serration': 'Under or Top serrated edges',
      'Material': 'Chrome-vanadium steel (HRC 58-62)',
      'Hole Spacing': 'Standard 2" / 3" center-to-center'
    },
    features: ['High carbon steel edge retention', 'Impact resistant core prevents breakage', 'Zinc-plated coat'],
    apps: ['Harvester Cutterbars', 'Agricultural Reapers']
  },
  {
    id: 'part-nh-chain',
    name: 'New Holland Feeder House Chain',
    category: 'harvester-parts',
    badge: 'Feeder',
    desc: 'Heavy-duty elevator feeder chain designed for New Holland combines. Ensures consistent flow of harvested material to the thresher.',
    specs: {
      'Chain Pitch': '38.4 mm (CA557 series)',
      'Slat Material': 'High tensile steel channel section',
      'Joining Type': 'Riveted pins with secure cotter links'
    },
    features: ['High breaking load limit', 'Pre-stretched to prevent elongation', 'Wear resistant bushing links'],
    apps: ['New Holland Combines', 'Material Elevator Housings']
  },
  {
    id: 'part-lifting-pump',
    name: 'Hydraulic Header Lifting Pump',
    category: 'harvester-parts',
    badge: 'Hydraulics',
    desc: 'High-pressure hydraulic gear pump engineered to raise and lower the heavy harvester header smoothly and instantly.',
    specs: {
      'Displacement': '16 cc/rev - 25 cc/rev',
      'Max Pressure': '250 bar (3625 PSI)',
      'Flange Type': 'Standard SAE 2-bolt mounting'
    },
    features: ['Cast iron body withstands pressures', 'High volumetric efficiency', 'Dual shaft seals prevent leaks'],
    apps: ['Harvester Header Controls', 'Tractor Hydraulics']
  },
  {
    id: 'part-spring',
    name: 'Tensioner Harvester Spring',
    category: 'harvester-parts',
    badge: 'Tension',
    desc: 'Heavy-duty steel tension springs for harvester belt pulleys. Ensures stable belt alignment and prevents slippage under sudden loads.',
    specs: {
      'Wire Diameter': '8.0 mm - 12.0 mm',
      'Material': 'Silicon-Manganese Spring Steel',
      'Surface': 'Zinc passivated rust protection'
    },
    features: ['Outstanding fatigue limit cycles', 'Consistent tension profiles', 'Robust hook ends'],
    apps: ['Belt Tensioners', 'Clutch Linkages']
  },
  {
    id: 'part-double-pump',
    name: 'Double Hydraulic Gear Pump',
    category: 'harvester-parts',
    badge: 'Hydraulics',
    desc: 'Tandem hydraulic pump running multiple circuits simultaneously (steering and header control) from a single engine drive shaft.',
    specs: {
      'Design': 'Tandem (Double stage) gear pump',
      'Output': 'Stage 1: 22cc, Stage 2: 14cc',
      'Max Speed': '3,000 RPM'
    },
    features: ['Compact tandem packaging saves space', 'Independent flow circuits', 'Extremely low noise profile'],
    apps: ['Steering & Header Control systems']
  },
  {
    id: 'part-clutch-cylinder',
    name: 'Hydraulic Clutch Master Cylinder',
    category: 'harvester-parts',
    badge: 'Hydraulics',
    desc: 'OEM quality hydraulic clutch master cylinder for smooth force transmission from the pedal to the clutch bearing.',
    specs: {
      'Bore Diameter': '19.05 mm (3/4")',
      'Body Material': 'Corrosion-proof anodized aluminum',
      'Fluid compatibility': 'DOT 3 / DOT 4 brake fluids'
    },
    features: ['Frictionless micro-finished cylinder bore', 'High temperature EPDM rubber cups', 'Consistent pedal feel'],
    apps: ['Harvester Clutch Operations', 'Agricultural Vehicles']
  },
  {
    id: 'part-brake-cylinder',
    name: 'Heavy Duty Wheel Brake Cylinder',
    category: 'harvester-parts',
    badge: 'Safety',
    desc: 'Reliable hydraulic wheel brake cylinders delivering high clamping force to harvester drum brakes in extreme field inclines.',
    specs: {
      'Bore size': '22.22 mm',
      'Material': 'Ductile Cast Iron',
      'Seal Type': 'High-performance dust boots fitted'
    },
    features: ['Excellent thermal tolerance', 'Heavy-duty casting construction', 'Ensures instant braking response'],
    apps: ['Harvester Braking Systems']
  },
  {
    id: 'part-tie-rod',
    name: 'Steering Tie Rod End Link',
    category: 'harvester-parts',
    badge: 'Steering',
    desc: 'Forged steering ball joint ends providing precise steering tracking and durable performance over rough muddy soil.',
    specs: {
      'Thread Size': 'M24 x 1.5 Right/Left hand',
      'Housing': 'Forged carbon steel housing',
      'Dust Boot': 'Polyurethane boot protects from water'
    },
    features: ['High torque ball pin design', 'Zero-play ball socket adjustment', 'Greaseable nipple fitting'],
    apps: ['Harvester Steering Systems', 'Tractors']
  },

  // KUBOTA PARTS
  {
    id: 'kubota-blades',
    name: 'Kubota Harvester Cutter Blades',
    category: 'kubota-parts',
    badge: 'Kubota OEM',
    desc: 'Laser-cut, heat-treated cutter blades engineered specifically for Kubota DC-70 and DC-68 combine harvesters.',
    specs: {
      'Fitment': 'Kubota DC-60, DC-68G, DC-70, DC-95',
      'Steel Quality': 'Chrome alloy spring steel',
      'Coating': 'Vapor-deposited wear resistant layer'
    },
    features: ['Exact OEM specifications compliance', 'Clean stalk cuts reduce fuel usage', 'Resistant to rock impacts'],
    apps: ['Kubota DC-70 Combine Headers']
  },
  {
    id: 'kubota-belts',
    name: 'Kubota Kevlar V-Belts',
    category: 'kubota-parts',
    badge: 'Kevlar',
    desc: 'High-strength Kevlar corded V-belts designed to transmit engine power to harvester components without stretching or slipping.',
    specs: {
      'Cord Material': 'Kevlar (Aramid) tension cords',
      'Profile': 'SB-Series, SC-Series profiles',
      'Heat Resistance': 'Up to 100°C continuous'
    },
    features: ['Zero stretch aramid fibers', 'High shock load absorption', 'Anti-static oil resistant jacket'],
    apps: ['Kubota Main Engine Drive', 'Header Drives']
  },
  {
    id: 'kubota-chains',
    name: 'Kubota Track Crawler Chains',
    category: 'kubota-parts',
    badge: 'Heavy Duty',
    desc: 'Ultra-tough steel crawler chains for Kubota rubber track systems. Engineered to withstand heavy loads in flooded rice paddy fields.',
    specs: {
      'Link Pitch': '90 mm pitch matching Kubota drive sprocket',
      'Bush type': 'Solid bushings hardened to HRC 60',
      'Pin connection': 'Press-fitted and mechanical locked'
    },
    features: ['Withstands muddy water immersion', 'Resists sprocket wear', 'Smooth track rotation'],
    apps: ['Kubota DC-70 Crawler tracks']
  },
  {
    id: 'kubota-filters',
    name: 'Kubota Oil & Hydraulic Filters',
    category: 'kubota-parts',
    badge: 'Filters',
    desc: 'High-capacity micro-fiber filtration media designed to keep Kubota engines and hydraulic fluid loops free from micro-contaminants.',
    specs: {
      'Filtration Rate': '99.5% efficiency at 10 microns',
      'Burst Pressure': '20 bar',
      'Media': 'Synthetic glass fiber blend'
    },
    features: ['Large dirt holding capacity', 'Silicone anti-drainback valves', 'Heavy-duty steel canister casing'],
    apps: ['Kubota Hydraulic Systems', 'Kubota Diesel Engines']
  },
  {
    id: 'kubota-components',
    name: 'Kubota Gearbox Gears & Shafts',
    category: 'kubota-parts',
    badge: 'Gearbox',
    desc: 'Replacement bevel gears, main shafts, and gear selectors for Kubota combine harvesters. CNC cut and case hardened.',
    specs: {
      'Material': '20CrMnTi Alloy steel',
      'Hardening': 'Carburizing and quenching',
      'Tolerance': 'DIN Class 6 gear accuracy'
    },
    features: ['Whisper-quiet gear meshes', 'Resists high-torque gear stripping', 'Direct fit replacement guaranteed'],
    apps: ['Kubota DC-70 Gearboxes']
  },

  // SEALS & LUBRICANTS
  {
    id: 'seal-oil',
    name: 'High-Pressure Rotary Oil Seals',
    category: 'seals-lubricants',
    badge: 'Seals',
    desc: 'Shaft oil seals engineered to retain oil/grease inside gearboxes while preventing external dust, mud, and water ingress.',
    specs: {
      'Material': 'NBR (Nitrile), Viton (FKM), PTFE (Teflon)',
      'Design': 'Double lip with garter spring (TC style)',
      'Max Speed': 'Up to 30 m/s'
    },
    features: ['Flexible sealing lip adjusts to shaft runout', 'Corrosion-proof steel support rings', 'Viton options for high temperature'],
    apps: ['Gearbox Output Shafts', 'Wheel Hubs', 'Crankshafts']
  },
  {
    id: 'seal-oring',
    name: 'Industrial Nitrile O-Ring Kits',
    category: 'seals-lubricants',
    badge: 'O-Rings',
    desc: 'Universal and customized B2B O-ring assortment boxes in Nitrile, Silicone, and Viton rubber, meeting AS568 and metric sizes.',
    specs: {
      'Hardness': '70 Shore A / 90 Shore A',
      'Chemicals': 'Resistant to hydraulic oil and gasoline',
      'Metric Range': '3 mm to 150 mm inside diameters'
    },
    features: ['High elasticity recovery', 'Comes in structured plastic organizer box', 'Excellent seal under gas/fluid pressures'],
    apps: ['Hydraulic Fittings', 'Control Valves', 'Flanges']
  },
  {
    id: 'lube-lubricants',
    name: 'SBC Premium Industrial Lubricants',
    category: 'seals-lubricants',
    badge: 'Lubricants',
    desc: 'Lithium-complex extreme pressure greases (EP2) and heavy-duty gear oils formulated to lubricate high-friction pins and bearings.',
    specs: {
      'Grease Grade': 'NLGI Grade 2 (Lithium Complex)',
      'Dropping Point': '260°C (High Temp rating)',
      'Viscosity': 'ISO VG 220 / 460 Gear Oils'
    },
    features: ['Outstanding water washout resistance', 'Contains anti-wear and rust inhibitors', 'Maintains film under shock loads'],
    apps: ['Harvester Bearings', 'Heavy Duty Gearboxes', 'Chains']
  }
];

// ==========================================
// 2. Application State Manager
// ==========================================
class AppStateManager {
  constructor() {
    this.rfqCart = this.loadCart() || [];
    this.searchQuery = '';
    this.activeCategory = 'all';
    this.currentView = 'home';
    this.selectedProduct = null;
  }

  // Load cart from localStorage for persistence
  loadCart() {
    try {
      const data = localStorage.getItem('sbc_rfq_cart');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  // Save cart
  saveCart() {
    try {
      localStorage.setItem('sbc_rfq_cart', JSON.stringify(this.rfqCart));
    } catch (e) {}
  }

  // Add Item to RFQ Cart
  addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    if (this.rfqCart.some(item => item.id === productId)) {
      this.showToast('Item is already in your RFQ list');
      return;
    }
    
    this.rfqCart.push(product);
    this.saveCart();
    this.updateCartBadge();
    this.renderCartItems();
    this.showToast(`Added ${product.name} to RFQ list`);
  }

  // Remove Item
  removeFromCart(productId) {
    this.rfqCart = this.rfqCart.filter(item => item.id !== productId);
    this.saveCart();
    this.updateCartBadge();
    this.renderCartItems();
    this.showToast('Item removed from RFQ list');
  }

  // Update badge UI count
  updateCartBadge() {
    const badge = document.getElementById('cart-badge-count');
    const badgeMobile = document.getElementById('cart-badge-count-mobile');
    const count = this.rfqCart.length;
    
    [badge, badgeMobile].forEach(el => {
      if (el) {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
      }
    });
  }

  // Toast Notification
  showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="toast-success-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }
}

// Instantiate state
const state = new AppStateManager();

// ==========================================
// 3. UI Rendering & DOM Actions
// ==========================================

// Switch visible pages based on route hash
function handleRouting() {
  const hash = window.location.hash.replace('#/', '') || 'home';
  state.currentView = hash;
  
  // Update view containers visibility
  const pages = document.querySelectorAll('.page-view');
  pages.forEach(page => {
    if (page.id === `view-${hash}`) {
      page.classList.add('active');
      page.style.display = 'block';
    } else {
      page.classList.remove('active');
      page.style.display = 'none';
    }
  });

  // Update Nav links active states
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const linkHash = link.getAttribute('href').replace('#/', '');
    if (linkHash === hash) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Scroll to top on navigation
  window.scrollTo(0, 0);
  
  // Close mobile navigation drawer if open
  const navMenu = document.getElementById('nav-menu-bar');
  if (navMenu) navMenu.classList.remove('open');
  
  // Specific Page Renderers
  if (hash === 'products') {
    renderProductsList();
  }
}

// Render dynamic products on products page
function renderProductsList() {
  const grid = document.getElementById('products-listing-grid');
  if (!grid) return;
  
  // Filter products
  const filtered = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                          p.desc.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                          p.id.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesCat = state.activeCategory === 'all' || p.category === state.activeCategory;
    return matchesSearch && matchesCat;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 80px 0; text-align: center; border: 1px dashed var(--color-border); border-radius: 16px; width:100%">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--color-text-light); margin-bottom: 16px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
        <h3 style="font-size: 1.25rem; margin-bottom: 8px;">No Products Found</h3>
        <p style="color: var(--color-text-muted);">Try resetting search filters or keywords.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const specRows = Object.entries(p.specs).slice(0, 3).map(([key, val]) => `
      <div class="product-card-spec-item">
        <span>${key}:</span>
        <strong>${val}</strong>
      </div>
    `).join('');

    const categoryLabel = p.category === 'bearings' ? 'Bearings' :
                          p.category === 'harvester-parts' ? 'Harvester Parts' :
                          p.category === 'kubota-parts' ? 'Kubota Spares' : 'Seals & Lube';

    // Map categories to images
    const pImg = p.category === 'bearings' ? 'images/cat-bearings.png' :
                 p.category === 'harvester-parts' ? 'images/cat-harvester.png' :
                 p.category === 'kubota-parts' ? 'images/cat-kubota.png' : 'images/cat-seals.png';

    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-card-img-wrapper" onclick="openProductModal('${p.id}')">
          <img src="${pImg}" alt="${p.name}" class="product-card-img" />
          ${p.badge ? `<span class="product-card-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-card-content">
          <span class="product-card-cat">${categoryLabel}</span>
          <h3 class="product-card-title" onclick="openProductModal('${p.id}')">${p.name}</h3>
          <div class="product-card-specs-preview">
            ${specRows}
          </div>
          <div class="product-card-actions">
            <button class="btn btn-secondary btn-sm" onclick="openProductModal('${p.id}')">Specs Sheet</button>
            <button class="btn btn-primary btn-sm" style="padding: 10px;" onclick="state.addToCart('${p.id}')" title="Add to RFQ List">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Render RFQ cart drawer items
state.renderCartItems = function() {
  const container = document.getElementById('rfq-items-list-container');
  const emptyView = document.getElementById('rfq-empty-container');
  const formBox = document.getElementById('rfq-form-box-container');
  const countTitle = document.getElementById('rfq-drawer-count-title');
  
  if (countTitle) countTitle.textContent = `Request Quote (${this.rfqCart.length})`;
  
  if (this.rfqCart.length === 0) {
    if (emptyView) emptyView.style.display = 'block';
    if (container) container.innerHTML = '';
    if (formBox) formBox.style.display = 'none';
    return;
  }

  if (emptyView) emptyView.style.display = 'none';
  if (formBox) formBox.style.display = 'block';
  
  if (container) {
    container.innerHTML = this.rfqCart.map(item => `
      <div class="rfq-item">
        <div class="rfq-item-info">
          <h4 class="rfq-item-name">${item.name}</h4>
          <span class="rfq-item-cat">${item.id}</span>
        </div>
        <div class="rfq-item-actions">
          <button class="rfq-item-remove" onclick="state.removeFromCart('${item.id}')" aria-label="Remove item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      </div>
    `).join('');
  }
};

// Open Product Specifications Modal
window.openProductModal = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  state.selectedProduct = product;
  
  const modal = document.getElementById('product-details-modal');
  if (!modal) return;
  
  // Map category images
  const pImg = product.category === 'bearings' ? 'images/cat-bearings.png' :
               product.category === 'harvester-parts' ? 'images/cat-harvester.png' :
               product.category === 'kubota-parts' ? 'images/cat-kubota.png' : 'images/cat-seals.png';

  const catLabel = product.category === 'bearings' ? 'Bearings' :
                   product.category === 'harvester-parts' ? 'Harvester Parts' :
                   product.category === 'kubota-parts' ? 'Kubota Spares' : 'Seals & Lube';

  const specRows = Object.entries(product.specs).map(([key, val]) => `
    <tr>
      <td>${key}</td>
      <td>${val}</td>
    </tr>
  `).join('');

  const featuresList = product.features.map(f => `
    <li style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 6px;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${f}</span>
    </li>
  `).join('');

  const appsTags = product.apps.map(a => `
    <span style="font-size: 0.8rem; background-color: var(--color-bg-light); border: 1px solid var(--color-border); padding: 4px 10px; border-radius: 4px; color: var(--color-text-muted);">${a}</span>
  `).join('');

  modal.innerHTML = `
    <div class="modal-overlay" onclick="closeProductModal()">
      <div class="modal-content" onclick="event.stopPropagation()">
        <button class="modal-close-btn" onclick="closeProductModal()" aria-label="Close specifications modal">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div class="modal-grid">
          <div class="modal-visual">
            <img src="${pImg}" alt="${product.name}" style="max-width: 100%; border-radius: 8px;" />
          </div>
          <div class="modal-info-panel" style="text-align: left;">
            <span class="modal-cat">${catLabel}</span>
            <h2 class="modal-title">${product.name}</h2>
            <p class="modal-desc">${product.desc}</p>
            
            <h3 class="modal-specs-title">Technical Specifications</h3>
            <table class="specs-table">
              <tbody>
                ${specRows}
              </tbody>
            </table>

            <div style="margin-bottom: 24px;">
              <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;">Key Features:</h4>
              <ul style="list-style: none;">
                ${featuresList}
              </ul>
            </div>

            <div style="margin-bottom: 32px;">
              <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;">Primary Applications:</h4>
              <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${appsTags}
              </div>
            </div>

            <div style="display: flex; gap: 12px;">
              <button onclick="state.addToCart('${product.id}'); closeProductModal();" class="btn btn-primary" style="flex: 1;">
                Add to Quote Request
              </button>
              <a href="https://wa.me/923004498132?text=Hello%20Sana%20Bearing%20Center%20Lahore%2C%20I%20am%20inquiring%20about%20your%20${encodeURIComponent(product.name)}." target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="display: inline-flex; align-items: center; gap: 6px;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Inquire WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  modal.style.display = 'flex';
};

window.closeProductModal = function() {
  const modal = document.getElementById('product-details-modal');
  if (modal) {
    modal.style.display = 'none';
    modal.innerHTML = '';
  }
  state.selectedProduct = null;
};

// ==========================================
// 4. Initializations & Global Event Listeners
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial Routing Setup
  window.addEventListener('hashchange', handleRouting);
  handleRouting();

  // 2. Load Cart
  state.updateCartBadge();
  state.renderCartItems();

  // 3. Scroll Header class toggle
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header-bar');
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add('header-scrolled');
        header.classList.remove('header-transparent');
      } else {
        header.classList.remove('header-scrolled');
        header.classList.add('header-transparent');
      }
    }
  });

  // 4. Mobile Menu Toggler
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu-bar');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // 5. Drawer open/close
  const cartBtn = document.getElementById('cart-badge-btn-elem');
  const cartBtnMobile = document.getElementById('cart-badge-btn-elem-mobile');
  const drawer = document.getElementById('rfq-cart-drawer');
  const closeDrawer = document.getElementById('rfq-drawer-close-btn');

  [cartBtn, cartBtnMobile].forEach(btn => {
    if (btn && drawer) {
      btn.addEventListener('click', () => {
        drawer.classList.add('open');
      });
    }
  });

  if (closeDrawer && drawer) {
    closeDrawer.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  }

  // 6. Search Input binding on products view
  const searchInput = document.getElementById('catalog-search-input-elem');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProductsList();
    });
  }

  // 7. Filter Buttons on products view
  const filterContainer = document.getElementById('catalog-filter-buttons-container');
  if (filterContainer) {
    filterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      
      // Update active styling
      filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      state.activeCategory = btn.getAttribute('data-cat');
      renderProductsList();
    });
  }

  // 8. Contact Form submission
  const contactForm = document.getElementById('contact-form-elem');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      state.showToast('Message sent! Sourcing managers will call you back within 2 hours.');
    });
  }

  // 9. RFQ Form submission
  const rfqForm = document.getElementById('rfq-drawer-form-elem');
  if (rfqForm) {
    rfqForm.addEventListener('submit', (e) => {
      e.preventDefault();
      rfqForm.reset();
      state.rfqCart = [];
      state.saveCart();
      state.updateCartBadge();
      state.renderCartItems();
      if (drawer) drawer.classList.remove('open');
      state.showToast('RFQ List Submitted! Quotation sheet sent to your WhatsApp/Email.');
    });
  }

  // 10. Newsletter Form submission
  const newsletterForms = document.querySelectorAll('.newsletter-form-elem');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.reset();
      state.showToast('Subscribed! Premium discounts and inventory updates loaded.');
    });
  });
});
