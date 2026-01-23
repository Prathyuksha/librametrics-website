/* ==========================================================================
   MachineHub - Machine Data
   Comprehensive database of civil and mechanical machines
   ========================================================================== */

const machineData = {
    // ==========================================================================
    // TESTING MACHINES
    // ==========================================================================
    testing: {
        name: "Testing Machines",
        icon: "fas fa-vial",
        description: "Equipment used for testing material properties, strength, hardness, and durability",
        machines: [
            {
                id: "utm",
                name: "Universal Testing Machine (UTM)",
                description: "A versatile machine used to test the tensile, compressive, and bending strength of materials. It can perform multiple types of tests on metals, polymers, ceramics, and composites.",
                working: "The UTM works by applying a controlled force to a specimen using hydraulic or electromechanical systems. Load cells measure the applied force while extensometers measure deformation. The machine records stress-strain data to determine material properties like yield strength, ultimate tensile strength, and elastic modulus.",
                domain: "Material Testing / Quality Control",
                applications: [
                    "Tensile testing of metals and polymers",
                    "Compression testing of concrete and ceramics",
                    "Flexural/bending tests on beams",
                    "Quality control in manufacturing",
                    "Research and development"
                ],
                specifications: {
                    "Capacity": "10 kN - 2000 kN",
                    "Test Types": "Tension, Compression, Flexure",
                    "Speed Range": "0.001 - 500 mm/min",
                    "Accuracy": "±0.5% of indicated load"
                }
            },
            {
                id: "ctm",
                name: "Compression Testing Machine (CTM)",
                description: "Specialized equipment designed primarily for testing the compressive strength of materials like concrete, bricks, cement, and other construction materials.",
                working: "CTM applies a gradually increasing compressive load to a specimen placed between two platens. The load is applied hydraulically, and the maximum load at which the specimen fails is recorded. This value is used to calculate compressive strength.",
                domain: "Construction Material Testing",
                applications: [
                    "Concrete cube/cylinder testing",
                    "Brick compression testing",
                    "Cement mortar testing",
                    "Paver block testing",
                    "Quality assurance in construction"
                ],
                specifications: {
                    "Capacity": "500 kN - 3000 kN",
                    "Platen Size": "150mm - 300mm",
                    "Loading Rate": "2.4 kN/s (concrete)",
                    "Accuracy": "±1% of indicated load"
                }
            },
            {
                id: "tensile-tester",
                name: "Tensile Testing Machine",
                description: "Equipment specifically designed for tensile testing to determine how materials react when pulling forces are applied, measuring properties like elongation and tensile strength.",
                working: "A specimen is gripped at both ends and pulled apart at a controlled rate. The machine measures the force required and the elongation of the specimen. Data is plotted as a stress-strain curve to determine yield point, ultimate strength, and breaking point.",
                domain: "Material Characterization",
                applications: [
                    "Metal wire and rod testing",
                    "Plastic film tensile testing",
                    "Rubber and elastomer testing",
                    "Textile strength testing",
                    "Adhesive bond strength testing"
                ],
                specifications: {
                    "Capacity": "1 kN - 600 kN",
                    "Grip Types": "Wedge, Pneumatic, Manual",
                    "Elongation Measurement": "Up to 1000%",
                    "Data Acquisition": "1000 Hz"
                }
            },
            {
                id: "flexural-tester",
                name: "Flexural Testing Machine",
                description: "Equipment used to determine the flexural strength and modulus of materials by applying bending loads, typically using three-point or four-point bending configurations.",
                working: "A specimen is placed on two supports and loaded at the center (3-point) or at two points (4-point). The machine measures the load and deflection to calculate flexural strength, flexural modulus, and the stress-strain behavior under bending.",
                domain: "Material Testing / Structural Analysis",
                applications: [
                    "Concrete beam flexural testing",
                    "Plastic flexural properties",
                    "Wood and timber testing",
                    "Composite material testing",
                    "Ceramic tile testing"
                ],
                specifications: {
                    "Test Methods": "3-point and 4-point bending",
                    "Span Length": "Adjustable 50-500mm",
                    "Load Capacity": "5 kN - 300 kN",
                    "Deflection Measurement": "±0.01mm"
                }
            },
            {
                id: "shear-tester",
                name: "Shear Testing Machine",
                description: "Equipment designed to measure the shear strength of materials, adhesives, fasteners, and joints by applying forces that cause sliding failure along a plane.",
                working: "Shear testing applies parallel forces in opposite directions to cause the material to fail along a shear plane. Different fixtures are used for direct shear, lap shear, and interlaminar shear tests. The maximum load divided by the shear area gives shear strength.",
                domain: "Material Testing / Joint Analysis",
                applications: [
                    "Adhesive lap shear testing",
                    "Bolt and rivet shear testing",
                    "Soil direct shear testing",
                    "Composite interlaminar shear",
                    "Weld joint testing"
                ],
                specifications: {
                    "Test Types": "Single/Double Lap Shear",
                    "Capacity": "10 kN - 500 kN",
                    "Fixture Types": "ASTM, ISO compliant",
                    "Speed Range": "0.5 - 50 mm/min"
                }
            },
            {
                id: "hardness-tester",
                name: "Hardness Testing Machine",
                description: "Equipment used to measure the hardness of materials by pressing an indenter into the surface and measuring the resulting indentation. Common scales include Rockwell, Brinell, and Vickers.",
                working: "An indenter (ball, cone, or pyramid) is pressed into the material surface under a specified load. Hardness is determined either by measuring the depth of penetration (Rockwell) or the size of the indentation (Brinell, Vickers). Each method suits different materials and applications.",
                domain: "Material Testing / Quality Control",
                applications: [
                    "Metal hardness testing",
                    "Heat treatment verification",
                    "Weld hardness testing",
                    "Coating hardness measurement",
                    "Quality control inspection"
                ],
                specifications: {
                    "Test Methods": "Rockwell, Brinell, Vickers, Knoop",
                    "Load Range": "1 kgf - 3000 kgf",
                    "Indenter Types": "Diamond, Carbide ball",
                    "Accuracy": "±0.5 HRC, ±1% HV"
                }
            },
            {
                id: "impact-tester",
                name: "Impact Testing Machine",
                description: "Equipment used to determine the impact resistance and toughness of materials using Charpy or Izod impact tests by measuring energy absorbed during fracture.",
                working: "A notched specimen is struck by a pendulum hammer of known potential energy. The energy absorbed by the specimen during fracture is calculated from the difference in pendulum height before and after impact. This indicates material toughness and brittleness.",
                domain: "Material Testing / Failure Analysis",
                applications: [
                    "Metal impact toughness testing",
                    "Plastic impact resistance",
                    "Temperature transition studies",
                    "Weld quality assessment",
                    "Material selection for safety"
                ],
                specifications: {
                    "Test Methods": "Charpy, Izod",
                    "Pendulum Capacity": "150J - 450J",
                    "Temperature Range": "-180°C to +200°C",
                    "Accuracy": "±0.5% of reading"
                }
            },
            {
                id: "fatigue-tester",
                name: "Fatigue Testing Machine",
                description: "Equipment designed to test materials under cyclic loading conditions to determine fatigue life, endurance limit, and crack propagation behavior.",
                working: "Specimens are subjected to repeated cyclic stresses (tension-compression, bending, or torsion) until failure occurs. The machine counts the number of cycles to failure at different stress levels to generate S-N curves that characterize fatigue behavior.",
                domain: "Material Testing / Durability Analysis",
                applications: [
                    "Aerospace component testing",
                    "Automotive fatigue testing",
                    "Welded joint fatigue life",
                    "Spring fatigue testing",
                    "Medical implant testing"
                ],
                specifications: {
                    "Loading Types": "Axial, Bending, Torsion",
                    "Frequency": "1 Hz - 100 Hz",
                    "Load Capacity": "1 kN - 500 kN",
                    "Cycle Counter": "10^9 cycles"
                }
            },
            {
                id: "creep-tester",
                name: "Creep Testing Machine",
                description: "Equipment used to measure the time-dependent deformation of materials under constant stress at elevated temperatures, critical for high-temperature applications.",
                working: "A constant tensile load is applied to a specimen maintained at elevated temperature. Deformation is measured over extended periods (hours to years). The data reveals creep rate, rupture time, and helps predict long-term material behavior under service conditions.",
                domain: "High Temperature Testing",
                applications: [
                    "Turbine blade material testing",
                    "Boiler tube assessment",
                    "Polymer long-term behavior",
                    "Nuclear component testing",
                    "Aerospace material qualification"
                ],
                specifications: {
                    "Temperature Range": "Up to 1200°C",
                    "Load Capacity": "5 kN - 100 kN",
                    "Test Duration": "100 - 100,000 hours",
                    "Strain Measurement": "±0.001mm"
                }
            },
            {
                id: "torsion-tester",
                name: "Torsion Testing Machine",
                description: "Equipment used to apply twisting forces to specimens to determine shear modulus, torsional strength, and the behavior of materials under torsional loading.",
                working: "One end of a specimen is fixed while the other is rotated, applying a torque. The machine measures the applied torque and angle of twist. This data is used to calculate shear stress, shear strain, and shear modulus of the material.",
                domain: "Material Testing / Shaft Analysis",
                applications: [
                    "Shaft and axle testing",
                    "Wire torsion testing",
                    "Fastener testing",
                    "Bone screw testing",
                    "Adhesive torsional strength"
                ],
                specifications: {
                    "Torque Capacity": "1 Nm - 2000 Nm",
                    "Rotation": "Continuous or limited",
                    "Speed": "0.1 - 360 °/min",
                    "Accuracy": "±0.5% of reading"
                }
            },
            {
                id: "tribometer",
                name: "Tribometer (Friction & Wear Tester)",
                description: "Equipment used to measure friction coefficients and wear rates of materials, coatings, and lubricants under various sliding and rolling conditions.",
                working: "A pin, ball, or flat specimen is loaded against a counter surface and relative motion is applied. The machine measures friction force and tracks wear through weight loss, profilometry, or optical methods. Various configurations simulate different contact conditions.",
                domain: "Tribology / Surface Engineering",
                applications: [
                    "Lubricant evaluation",
                    "Coating wear testing",
                    "Brake material testing",
                    "Bearing material selection",
                    "Surface treatment assessment"
                ],
                specifications: {
                    "Test Configurations": "Pin-on-disk, Ball-on-flat",
                    "Load Range": "1 N - 200 N",
                    "Speed": "0.01 - 10 m/s",
                    "Friction Resolution": "0.001"
                }
            },
            {
                id: "ndt-ut",
                name: "Ultrasonic Testing (UT) Equipment",
                description: "Non-destructive testing equipment that uses high-frequency sound waves to detect internal flaws, measure thickness, and characterize materials without damaging them.",
                working: "A transducer sends ultrasonic pulses into the material. Sound waves reflect from interfaces, defects, or the back wall. The time and amplitude of echoes are analyzed to determine flaw location, size, and material thickness.",
                domain: "Non-Destructive Testing",
                applications: [
                    "Weld inspection",
                    "Thickness measurement",
                    "Flaw detection in castings",
                    "Composite inspection",
                    "Corrosion monitoring"
                ],
                specifications: {
                    "Frequency Range": "0.5 - 25 MHz",
                    "Thickness Range": "0.1 - 500 mm",
                    "Display": "A-scan, B-scan, C-scan",
                    "Accuracy": "±0.1mm"
                }
            }
        ]
    },

    // ==========================================================================
    // ROTATING MACHINERY
    // ==========================================================================
    rotating: {
        name: "Rotating Machinery",
        icon: "fas fa-sync-alt",
        description: "Machines with rotating components for power generation, fluid handling, and mechanical power transmission",
        machines: [
            {
                id: "electric-motor",
                name: "Electric Motor",
                description: "A machine that converts electrical energy into mechanical rotational energy using electromagnetic principles. Available in AC (induction, synchronous) and DC types.",
                working: "In AC induction motors, a rotating magnetic field is created in the stator windings, which induces current in the rotor conductors, producing torque. In DC motors, current through armature windings in a magnetic field produces force on the conductors, causing rotation.",
                domain: "Power Conversion / Industrial Drive",
                applications: [
                    "Industrial machinery drives",
                    "HVAC systems",
                    "Pumps and compressors",
                    "Conveyor systems",
                    "Electric vehicles"
                ],
                specifications: {
                    "Power Range": "0.1 kW - 20 MW",
                    "Speed": "750 - 3600 RPM",
                    "Efficiency": "85% - 97%",
                    "Voltage": "230V - 11kV"
                }
            },
            {
                id: "steam-turbine",
                name: "Steam Turbine",
                description: "A rotary heat engine that extracts thermal energy from pressurized steam and converts it into mechanical work on a rotating output shaft.",
                working: "High-pressure steam expands through a series of stationary nozzles or blades, converting thermal energy to kinetic energy. This high-velocity steam then impinges on rotating blades, transferring momentum and creating shaft rotation.",
                domain: "Power Generation / Industrial Process",
                applications: [
                    "Thermal power plants",
                    "Combined cycle plants",
                    "Industrial cogeneration",
                    "Marine propulsion",
                    "Process industry drives"
                ],
                specifications: {
                    "Power Output": "1 MW - 1800 MW",
                    "Steam Pressure": "10 - 300 bar",
                    "Steam Temperature": "200°C - 600°C",
                    "Efficiency": "35% - 45%"
                }
            },
            {
                id: "gas-turbine",
                name: "Gas Turbine",
                description: "An internal combustion engine that uses compressed air and fuel combustion to spin a turbine and generate mechanical power or thrust.",
                working: "Air is compressed in a compressor section, mixed with fuel and ignited in the combustion chamber. The hot, high-pressure gas expands through turbine blades, driving the compressor and producing useful work on the output shaft.",
                domain: "Power Generation / Aviation",
                applications: [
                    "Aircraft jet engines",
                    "Power generation",
                    "Oil and gas industry",
                    "Marine propulsion",
                    "Industrial drives"
                ],
                specifications: {
                    "Power Output": "1 MW - 500 MW",
                    "Firing Temperature": "1100°C - 1600°C",
                    "Pressure Ratio": "10:1 - 40:1",
                    "Efficiency": "30% - 44%"
                }
            },
            {
                id: "hydraulic-turbine",
                name: "Hydraulic Turbine",
                description: "A rotary machine that converts the kinetic and potential energy of water into mechanical energy, used in hydroelectric power generation.",
                working: "Water flows through the turbine, impinging on curved blades. Impulse turbines (Pelton) use high-velocity jets, while reaction turbines (Francis, Kaplan) use pressure differences across blades. The water's energy is transferred to the rotating runner.",
                domain: "Hydroelectric Power",
                applications: [
                    "Hydroelectric power plants",
                    "Pumped storage facilities",
                    "Small hydro installations",
                    "Run-of-river plants",
                    "Tidal power generation"
                ],
                specifications: {
                    "Types": "Pelton, Francis, Kaplan",
                    "Head Range": "2m - 2000m",
                    "Power Output": "100 kW - 800 MW",
                    "Efficiency": "85% - 95%"
                }
            },
            {
                id: "wind-turbine",
                name: "Wind Turbine",
                description: "A machine that converts kinetic energy from wind into electrical energy using aerodynamic rotor blades connected to a generator.",
                working: "Wind flowing over the airfoil-shaped blades creates lift and drag forces, causing rotation. The rotor shaft connects through a gearbox (or directly in direct-drive designs) to a generator that produces electricity.",
                domain: "Renewable Energy",
                applications: [
                    "Utility-scale wind farms",
                    "Offshore wind power",
                    "Distributed generation",
                    "Rural electrification",
                    "Hybrid power systems"
                ],
                specifications: {
                    "Capacity": "1 kW - 15 MW",
                    "Rotor Diameter": "3m - 220m",
                    "Hub Height": "20m - 150m",
                    "Cut-in Speed": "3 - 4 m/s"
                }
            },
            {
                id: "centrifugal-pump",
                name: "Centrifugal Pump",
                description: "A rotodynamic pump that uses a rotating impeller to increase fluid pressure and flow rate through centrifugal force.",
                working: "Fluid enters the pump impeller axially at the eye and is accelerated radially outward by centrifugal force. The kinetic energy is converted to pressure energy in the volute casing as the fluid exits tangentially.",
                domain: "Fluid Handling / Process Industry",
                applications: [
                    "Water supply systems",
                    "Industrial process pumping",
                    "HVAC systems",
                    "Chemical processing",
                    "Oil and gas production"
                ],
                specifications: {
                    "Flow Rate": "1 - 50,000 m³/h",
                    "Head": "5 - 500 m",
                    "Power": "0.5 kW - 5 MW",
                    "Efficiency": "60% - 90%"
                }
            },
            {
                id: "positive-displacement-pump",
                name: "Positive Displacement Pump",
                description: "A pump that moves fluid by trapping a fixed amount and forcing it into the discharge pipe, providing constant flow regardless of pressure.",
                working: "Mechanical elements (gears, pistons, vanes, or screws) trap fluid in enclosed volumes and physically displace it from suction to discharge. Flow is proportional to speed and displacement volume, independent of discharge pressure.",
                domain: "Fluid Handling / Precision Metering",
                applications: [
                    "Hydraulic systems",
                    "High-pressure applications",
                    "Viscous fluid handling",
                    "Metering and dosing",
                    "Oil field pumping"
                ],
                specifications: {
                    "Types": "Gear, Piston, Vane, Screw",
                    "Pressure": "Up to 700 bar",
                    "Flow Rate": "0.1 - 5000 L/min",
                    "Efficiency": "80% - 95%"
                }
            },
            {
                id: "centrifugal-compressor",
                name: "Centrifugal Compressor",
                description: "A dynamic compressor that uses rotating impellers to accelerate gas radially, converting velocity into pressure rise.",
                working: "Gas enters the impeller eye and is accelerated radially by centrifugal force. High-velocity gas enters the diffuser where kinetic energy converts to pressure. Multiple stages can achieve higher compression ratios.",
                domain: "Gas Compression / Process Industry",
                applications: [
                    "Petrochemical plants",
                    "Natural gas processing",
                    "Refrigeration systems",
                    "Air separation plants",
                    "Gas pipeline compression"
                ],
                specifications: {
                    "Flow Rate": "100 - 500,000 m³/h",
                    "Pressure Ratio": "1.5 - 12 per stage",
                    "Power": "100 kW - 50 MW",
                    "Efficiency": "75% - 85%"
                }
            },
            {
                id: "reciprocating-compressor",
                name: "Reciprocating Compressor",
                description: "A positive displacement compressor that uses pistons driven by a crankshaft to compress gas in cylinders.",
                working: "A piston moves inside a cylinder, drawing gas through suction valves on the intake stroke and compressing it on the compression stroke until discharge valves open. Multiple cylinders and stages achieve higher pressures.",
                domain: "Gas Compression / Industrial",
                applications: [
                    "Natural gas compression",
                    "Refrigeration systems",
                    "Air compression",
                    "Hydrogen compression",
                    "CNG stations"
                ],
                specifications: {
                    "Pressure": "Up to 1000 bar",
                    "Flow Rate": "10 - 10,000 m³/h",
                    "Stages": "1 - 6",
                    "Efficiency": "70% - 90%"
                }
            },
            {
                id: "screw-compressor",
                name: "Screw Compressor",
                description: "A positive displacement compressor using two helical rotors (screws) to compress gas continuously as it moves along the rotor length.",
                working: "Interlocking male and female helical rotors trap gas at the suction end. As the rotors turn, the trapped gas volume decreases along the rotor length, compressing the gas until it exits at the discharge port.",
                domain: "Industrial Air / Refrigeration",
                applications: [
                    "Industrial compressed air",
                    "Refrigeration and HVAC",
                    "Process gas compression",
                    "Pneumatic systems",
                    "Food processing"
                ],
                specifications: {
                    "Pressure": "5 - 15 bar (typical)",
                    "Flow Rate": "0.5 - 100 m³/min",
                    "Power": "2 - 500 kW",
                    "Oil-Free Options": "Available"
                }
            },
            {
                id: "gearbox",
                name: "Industrial Gearbox",
                description: "A mechanical device containing gears that transmits and modifies rotational speed and torque between a prime mover and driven equipment.",
                working: "Input shaft rotation is transmitted through meshing gears to the output shaft. Gear ratios determine speed reduction/increase and torque multiplication. Various gear types (spur, helical, bevel, planetary) suit different applications.",
                domain: "Power Transmission",
                applications: [
                    "Wind turbine drives",
                    "Conveyor systems",
                    "Mixer drives",
                    "Crane hoists",
                    "Rolling mill drives"
                ],
                specifications: {
                    "Gear Types": "Helical, Bevel, Planetary",
                    "Ratio Range": "1:1 - 1000:1",
                    "Power Rating": "1 kW - 50 MW",
                    "Efficiency": "95% - 99% per stage"
                }
            },
            {
                id: "bearing",
                name: "Bearings (Rolling & Plain)",
                description: "Machine elements that support rotating shafts, reduce friction, and constrain relative motion to desired directions while minimizing energy loss.",
                working: "Rolling bearings use balls or rollers between races to minimize friction through rolling contact. Plain bearings use a fluid film (hydrodynamic) or solid lubricant between sliding surfaces. Both types support radial and/or axial loads.",
                domain: "Machine Elements / Support Systems",
                applications: [
                    "Motor and generator shafts",
                    "Turbine rotor support",
                    "Vehicle wheel hubs",
                    "Conveyor rollers",
                    "Spindle assemblies"
                ],
                specifications: {
                    "Types": "Ball, Roller, Sleeve, Thrust",
                    "Load Rating": "1 kN - 10,000 kN",
                    "Speed Rating": "Up to 100,000 RPM",
                    "Life": "L10 based on application"
                }
            }
        ]
    },

    // ==========================================================================
    // STRUCTURAL SYSTEMS
    // ==========================================================================
    structural: {
        name: "Structural Systems",
        icon: "fas fa-archway",
        description: "Load-bearing structures and components used in civil and mechanical engineering construction",
        machines: [
            {
                id: "bridge-girder",
                name: "Bridge Girder",
                description: "A horizontal structural element that spans openings and supports loads, transferring them to vertical supports like piers or abutments.",
                working: "Girders resist bending moments and shear forces from applied loads. The cross-section (I-beam, box, or plate girder) is designed to efficiently resist internal stresses. Composite action with deck slabs improves load capacity.",
                domain: "Bridge Engineering",
                applications: [
                    "Highway bridges",
                    "Railway bridges",
                    "Pedestrian overpasses",
                    "Industrial structures",
                    "Building floor systems"
                ],
                specifications: {
                    "Types": "I-beam, Box, Plate girder",
                    "Span Range": "10m - 200m",
                    "Materials": "Steel, Concrete, Composite",
                    "Load Capacity": "Based on design standards"
                }
            },
            {
                id: "truss-structure",
                name: "Truss Structure",
                description: "A framework of triangular units constructed with straight members whose ends are connected at joints, efficiently resisting loads through axial forces.",
                working: "Trusses carry loads primarily through axial tension and compression in members, avoiding bending. The triangular geometry ensures stability. Different configurations (Pratt, Warren, Howe) optimize member forces for specific loading patterns.",
                domain: "Structural Engineering",
                applications: [
                    "Roof structures",
                    "Bridge spans",
                    "Transmission towers",
                    "Crane booms",
                    "Space frames"
                ],
                specifications: {
                    "Types": "Pratt, Warren, Howe, K-truss",
                    "Span": "15m - 150m",
                    "Materials": "Steel, Aluminum, Timber",
                    "Depth-to-Span": "1:10 to 1:15"
                }
            },
            {
                id: "beam-structure",
                name: "Structural Beam",
                description: "A horizontal member that carries loads perpendicular to its length, resisting bending and shear while transferring loads to supports.",
                working: "When loaded, the beam develops internal bending moments and shear forces. The top fibers compress while bottom fibers are in tension (for positive moment). The beam's cross-section and material determine its load-carrying capacity.",
                domain: "Building Structures",
                applications: [
                    "Floor and roof framing",
                    "Lintels over openings",
                    "Transfer beams",
                    "Crane runways",
                    "Equipment supports"
                ],
                specifications: {
                    "Types": "Simple, Continuous, Cantilever",
                    "Sections": "W, S, C, HSS, Concrete",
                    "Span Range": "3m - 30m",
                    "Design Codes": "AISC, ACI, Eurocode"
                }
            },
            {
                id: "column-structure",
                name: "Structural Column",
                description: "A vertical member that transmits compressive loads from beams and slabs to the foundation, designed to resist buckling and eccentric loads.",
                working: "Columns primarily resist axial compression but must also handle bending moments from eccentric loads or lateral forces. Slenderness ratio determines whether failure is by crushing or buckling. Reinforcement or stiffeners prevent local instabilities.",
                domain: "Building Structures",
                applications: [
                    "Building frames",
                    "Industrial structures",
                    "Bridge piers",
                    "Elevated tanks",
                    "Multi-story construction"
                ],
                specifications: {
                    "Types": "Short, Long/Slender",
                    "Shapes": "Round, Square, W-section",
                    "Materials": "Steel, RC, Composite",
                    "Height": "3m - 50m typical"
                }
            },
            {
                id: "arch-structure",
                name: "Arch Structure",
                description: "A curved structure that spans an opening and supports loads primarily through compression, transferring forces to abutments at the supports.",
                working: "The curved shape converts vertical loads into compression along the arch axis, which is transferred to the abutments as inclined thrust. Properly designed arches experience minimal bending, making efficient use of material.",
                domain: "Bridge & Building Structures",
                applications: [
                    "Arch bridges",
                    "Stadium roofs",
                    "Tunnel linings",
                    "Architectural features",
                    "Dam spillways"
                ],
                specifications: {
                    "Types": "Parabolic, Circular, Tied",
                    "Span": "20m - 500m",
                    "Rise-to-Span": "1:5 to 1:10",
                    "Materials": "Steel, Concrete, Masonry"
                }
            },
            {
                id: "cable-structure",
                name: "Cable-Stayed/Suspension Structure",
                description: "Structures that use cables in tension to support loads over long spans, either as suspension cables or stays connected to towers.",
                working: "Cables carry loads in pure tension, the most efficient stress state. In suspension bridges, main cables hang in catenary curves and support the deck via hangers. Cable-stayed bridges have inclined cables directly connecting towers to the deck.",
                domain: "Long-Span Structures",
                applications: [
                    "Suspension bridges",
                    "Cable-stayed bridges",
                    "Tensile roofs",
                    "Guyed towers",
                    "Cable-net facades"
                ],
                specifications: {
                    "Span": "200m - 2000m",
                    "Cable Types": "Strand, Wire rope, Bar",
                    "Tower Height": "Based on span",
                    "Material": "High-strength steel"
                }
            },
            {
                id: "foundation-system",
                name: "Foundation Systems",
                description: "Structural elements that transfer building and structural loads to the ground, including shallow footings and deep pile foundations.",
                working: "Foundations distribute concentrated structural loads over a larger soil area to prevent excessive settlement or bearing failure. Shallow foundations work near the surface while deep foundations (piles) transfer loads to stronger soil or rock at depth.",
                domain: "Geotechnical/Structural",
                applications: [
                    "Building foundations",
                    "Bridge abutments",
                    "Retaining walls",
                    "Equipment bases",
                    "Tower foundations"
                ],
                specifications: {
                    "Shallow Types": "Spread, Mat, Combined",
                    "Deep Types": "Driven piles, Drilled shafts",
                    "Capacity": "Based on soil conditions",
                    "Design": "ACI 318, BS 8004"
                }
            },
            {
                id: "retaining-wall",
                name: "Retaining Wall",
                description: "A structure designed to resist lateral earth pressure and retain soil or other materials at different elevations on either side.",
                working: "Retaining walls counteract soil pressure through their weight (gravity walls), structural action (cantilever walls), or a combination with soil reinforcement (MSE walls). Proper drainage prevents hydrostatic pressure buildup.",
                domain: "Geotechnical Engineering",
                applications: [
                    "Highway cuts and fills",
                    "Building basements",
                    "Bridge abutments",
                    "Waterfront structures",
                    "Slope stabilization"
                ],
                specifications: {
                    "Types": "Gravity, Cantilever, MSE, Sheet pile",
                    "Height": "1m - 20m",
                    "Materials": "Concrete, Steel, Gabion",
                    "Design": "Rankine, Coulomb theory"
                }
            },
            {
                id: "shell-structure",
                name: "Shell Structure",
                description: "A thin curved plate structure that carries loads primarily through in-plane membrane stresses, providing strength with minimal material.",
                working: "The curved geometry allows shells to resist loads through tension and compression in the surface rather than bending. This membrane action makes shells extremely efficient for spanning large areas with minimal thickness.",
                domain: "Architectural Structures",
                applications: [
                    "Domes and vaults",
                    "Cooling tower shells",
                    "Storage tanks",
                    "Aircraft fuselages",
                    "Pressure vessels"
                ],
                specifications: {
                    "Types": "Dome, Barrel, Hyperbolic",
                    "Span": "Up to 200m",
                    "Thickness": "50mm - 300mm",
                    "Materials": "RC, Steel, FRP"
                }
            },
            {
                id: "space-frame",
                name: "Space Frame/Truss",
                description: "A three-dimensional structural system of linear elements arranged so loads cause mainly axial forces in members, creating lightweight long-span structures.",
                working: "Space frames distribute loads through a network of interconnected members in three dimensions. The geometry creates redundancy and load sharing. Joints are typically pinned (ball) or rigid (welded), affecting member forces.",
                domain: "Long-Span Roofs",
                applications: [
                    "Exhibition halls",
                    "Airport terminals",
                    "Sports arenas",
                    "Atriums",
                    "Industrial buildings"
                ],
                specifications: {
                    "Module Size": "1m - 5m",
                    "Span": "30m - 150m",
                    "Depth": "Span/20 to Span/30",
                    "Materials": "Steel, Aluminum"
                }
            }
        ]
    },

    // ==========================================================================
    // HEAVY EQUIPMENT
    // ==========================================================================
    heavy: {
        name: "Heavy Equipment",
        icon: "fas fa-truck-loading",
        description: "Large machinery used for construction, material handling, and industrial operations",
        machines: [
            {
                id: "tower-crane",
                name: "Tower Crane",
                description: "A type of fixed crane with a tall mast and horizontal jib, used for lifting and moving heavy materials on construction sites, especially for tall buildings.",
                working: "The crane consists of a vertical tower (mast), horizontal jib, and counter-jib with counterweights. A trolley moves along the jib, and the hook block can be raised/lowered. Slewing enables 360° rotation. Load moment limiters ensure safe operation.",
                domain: "Construction / Material Handling",
                applications: [
                    "High-rise construction",
                    "Bridge construction",
                    "Industrial plant erection",
                    "Port operations",
                    "Wind turbine installation"
                ],
                specifications: {
                    "Max Capacity": "3 - 80 tonnes",
                    "Jib Length": "30m - 80m",
                    "Tower Height": "20m - 265m",
                    "Tip Capacity": "1 - 20 tonnes"
                }
            },
            {
                id: "mobile-crane",
                name: "Mobile Crane",
                description: "A crane mounted on a wheeled or tracked carrier, providing flexibility to move around job sites while handling various lifting tasks.",
                working: "A telescopic or lattice boom mounted on a mobile chassis provides lifting capability. Outriggers extend to stabilize the crane during lifting. Hydraulic systems control boom extension, elevation, and load handling.",
                domain: "Construction / Logistics",
                applications: [
                    "Construction lifting",
                    "Equipment installation",
                    "Emergency recovery",
                    "Shipping and logistics",
                    "Infrastructure maintenance"
                ],
                specifications: {
                    "Capacity": "10 - 1200 tonnes",
                    "Boom Length": "10m - 100m",
                    "Types": "All-terrain, Rough terrain, Truck",
                    "Mobility": "On-road, Off-road"
                }
            },
            {
                id: "hydraulic-press",
                name: "Hydraulic Press",
                description: "A machine that uses hydraulic cylinders to generate compressive force for forming, forging, stamping, and pressing operations.",
                working: "Pascal's law states pressure applied to a confined fluid transmits equally in all directions. A small force on a small piston creates high pressure that acts on a large piston, multiplying force. This enables enormous pressing forces with moderate input.",
                domain: "Manufacturing / Metal Forming",
                applications: [
                    "Metal forging",
                    "Sheet metal forming",
                    "Powder compaction",
                    "Rubber molding",
                    "Assembly pressing"
                ],
                specifications: {
                    "Force Capacity": "10 - 100,000 tonnes",
                    "Stroke": "100mm - 2000mm",
                    "Speed": "5 - 100 mm/s",
                    "Bed Size": "Custom to application"
                }
            },
            {
                id: "excavator",
                name: "Excavator",
                description: "Heavy construction equipment with a boom, stick, and bucket used for digging, trenching, material handling, and demolition.",
                working: "Hydraulic cylinders control the boom, stick (arm), and bucket movements. The operator controls multiple functions simultaneously. A rotating platform (house) sits on tracks or wheels. The bucket digs by curling inward.",
                domain: "Construction / Earthmoving",
                applications: [
                    "Excavation and trenching",
                    "Foundation digging",
                    "Material handling",
                    "Demolition",
                    "Mining operations"
                ],
                specifications: {
                    "Operating Weight": "1 - 900 tonnes",
                    "Bucket Capacity": "0.1 - 45 m³",
                    "Digging Depth": "3m - 22m",
                    "Engine Power": "15 - 3000 kW"
                }
            },
            {
                id: "bulldozer",
                name: "Bulldozer",
                description: "A tracked heavy equipment machine with a large metal blade used for pushing soil, sand, rubble, and other materials.",
                working: "The crawler tracks provide traction and flotation on soft ground. The front-mounted blade can be raised, lowered, and tilted hydraulically. The machine's weight provides the reaction force needed to push material forward.",
                domain: "Construction / Mining",
                applications: [
                    "Land clearing",
                    "Grading and leveling",
                    "Pushing scrapers",
                    "Road construction",
                    "Mining operations"
                ],
                specifications: {
                    "Operating Weight": "8 - 100 tonnes",
                    "Blade Width": "2.5m - 7m",
                    "Engine Power": "75 - 700 kW",
                    "Ground Pressure": "30 - 100 kPa"
                }
            },
            {
                id: "wheel-loader",
                name: "Wheel Loader",
                description: "A heavy equipment machine with a front-mounted bucket on arms used for loading materials into trucks, moving materials, and general earthmoving.",
                working: "Hydraulic systems control the lift arms and bucket. Articulated steering allows tight turns. The bucket is filled by driving into material, then the arms lift for transport and dumping. Four-wheel drive provides traction.",
                domain: "Construction / Mining",
                applications: [
                    "Loading trucks",
                    "Stockpile management",
                    "Snow removal",
                    "Quarry operations",
                    "Agricultural handling"
                ],
                specifications: {
                    "Operating Weight": "5 - 250 tonnes",
                    "Bucket Capacity": "1 - 40 m³",
                    "Engine Power": "50 - 1500 kW",
                    "Lift Capacity": "2 - 70 tonnes"
                }
            },
            {
                id: "forklift",
                name: "Forklift Truck",
                description: "A powered industrial truck with a forked platform that can be raised and lowered for lifting and transporting palletized loads.",
                working: "A mast with hydraulic cylinders raises and lowers the forks. The counterweight at the rear balances the load. Tilt cylinders angle the mast for load security. Various power sources include electric, LPG, and diesel.",
                domain: "Material Handling / Warehousing",
                applications: [
                    "Warehouse operations",
                    "Loading docks",
                    "Manufacturing plants",
                    "Distribution centers",
                    "Construction sites"
                ],
                specifications: {
                    "Capacity": "1 - 50 tonnes",
                    "Lift Height": "3m - 12m",
                    "Power": "Electric, IC engine",
                    "Types": "Counterbalance, Reach, Order picker"
                }
            },
            {
                id: "concrete-mixer",
                name: "Concrete Mixer Truck",
                description: "A truck with a rotating drum that mixes and transports ready-mixed concrete from batching plant to construction site.",
                working: "The drum rotates continuously during transport to keep concrete mixed and prevent setting. Spiral blades inside the drum mix contents when rotating one direction and discharge when reversed. Water can be added en route if needed.",
                domain: "Construction",
                applications: [
                    "Building construction",
                    "Road construction",
                    "Bridge decks",
                    "Foundation pours",
                    "Ready-mix delivery"
                ],
                specifications: {
                    "Drum Capacity": "4 - 15 m³",
                    "Discharge Rate": "10 - 25 m³/hr",
                    "Drum Speed": "2 - 15 RPM",
                    "Chassis": "6x4, 8x4 configurations"
                }
            },
            {
                id: "pile-driver",
                name: "Pile Driver",
                description: "Heavy equipment used to drive piles into soil to provide foundation support for buildings, bridges, and other structures.",
                working: "A heavy weight (hammer) is repeatedly raised and dropped onto the pile head, driving it into the ground. Types include drop hammers, diesel hammers, hydraulic hammers, and vibratory drivers. Impact energy and frequency vary by method.",
                domain: "Foundation Engineering",
                applications: [
                    "Deep foundations",
                    "Bridge piers",
                    "Retaining walls",
                    "Marine structures",
                    "Transmission towers"
                ],
                specifications: {
                    "Hammer Types": "Drop, Diesel, Hydraulic, Vibratory",
                    "Energy": "10 - 500 kJ",
                    "Pile Types": "Steel, Concrete, Timber",
                    "Pile Size": "200mm - 2000mm"
                }
            },
            {
                id: "road-roller",
                name: "Road Roller / Compactor",
                description: "Heavy equipment used to compact soil, gravel, asphalt, or concrete during road construction and earthwork.",
                working: "The heavy drum(s) apply static weight and/or vibration to compact underlying material. Vibration increases effective compaction force. Smooth drums suit asphalt while padfoot drums are used for cohesive soils.",
                domain: "Road Construction",
                applications: [
                    "Road construction",
                    "Earthwork compaction",
                    "Asphalt paving",
                    "Landfill operations",
                    "Foundation preparation"
                ],
                specifications: {
                    "Operating Weight": "1 - 25 tonnes",
                    "Drum Width": "1m - 2.2m",
                    "Types": "Single/Tandem drum, Pneumatic",
                    "Vibration Frequency": "25 - 50 Hz"
                }
            },
            {
                id: "asphalt-paver",
                name: "Asphalt Paver",
                description: "Heavy equipment used to distribute and partially compact asphalt during road construction, creating a smooth, even surface.",
                working: "Asphalt is fed from dump trucks into the hopper. Conveyors move material to the rear where augers spread it evenly. The screed levels and pre-compacts the material to the desired thickness and profile.",
                domain: "Road Construction",
                applications: [
                    "Highway paving",
                    "Airport runways",
                    "Parking lots",
                    "City streets",
                    "Industrial yards"
                ],
                specifications: {
                    "Paving Width": "2.5m - 12m",
                    "Layer Thickness": "10mm - 300mm",
                    "Paving Speed": "2 - 25 m/min",
                    "Hopper Capacity": "8 - 20 tonnes"
                }
            },
            {
                id: "concrete-pump",
                name: "Concrete Pump",
                description: "Equipment used to transfer liquid concrete from mixer trucks to construction locations, either by boom or pipeline.",
                working: "A pump mechanism (piston or squeeze-peristaltic) pushes concrete through pipes or hoses. Boom pumps have an articulating arm for precise placement. Line pumps use flexible hoses for longer distances or confined spaces.",
                domain: "Construction",
                applications: [
                    "High-rise construction",
                    "Foundation pours",
                    "Tunnel lining",
                    "Bridge decks",
                    "Swimming pools"
                ],
                specifications: {
                    "Output": "30 - 200 m³/hr",
                    "Pumping Distance": "Up to 500m",
                    "Boom Reach": "20m - 70m",
                    "Pressure": "Up to 200 bar"
                }
            }
        ]
    },

    // ==========================================================================
    // MANUFACTURING MACHINES
    // ==========================================================================
    manufacturing: {
        name: "Manufacturing Machines",
        icon: "fas fa-industry",
        description: "Machines used in production, machining, and manufacturing processes",
        machines: [
            {
                id: "cnc-machine",
                name: "CNC Machining Center",
                description: "A computer-controlled machine tool that automatically performs various machining operations like milling, drilling, and boring with high precision.",
                working: "Computer Numerical Control (CNC) interprets programmed G-code instructions to control servo motors that position the cutting tool relative to the workpiece. Multiple axes of motion enable complex 3D geometries. Tool changers allow automatic tool selection.",
                domain: "Precision Manufacturing",
                applications: [
                    "Aerospace components",
                    "Automotive parts",
                    "Medical devices",
                    "Mold making",
                    "Prototype development"
                ],
                specifications: {
                    "Axes": "3, 4, or 5-axis",
                    "Spindle Speed": "Up to 40,000 RPM",
                    "Positioning Accuracy": "±0.005mm",
                    "Tool Capacity": "20 - 120 tools"
                }
            },
            {
                id: "lathe",
                name: "Lathe Machine",
                description: "A machine tool that rotates a workpiece about an axis while cutting tools remove material to create cylindrical parts.",
                working: "The workpiece is held in a chuck or between centers and rotated by a spindle. A cutting tool mounted on a carriage moves along and into the workpiece to perform turning, facing, threading, and other operations.",
                domain: "Machining / Manufacturing",
                applications: [
                    "Shaft manufacturing",
                    "Thread cutting",
                    "Cylindrical parts",
                    "Facing and boring",
                    "Taper turning"
                ],
                specifications: {
                    "Types": "Engine, Turret, CNC",
                    "Swing": "200mm - 2000mm",
                    "Between Centers": "500mm - 6000mm",
                    "Spindle Speed": "50 - 4000 RPM"
                }
            },
            {
                id: "milling-machine",
                name: "Milling Machine",
                description: "A machine tool that uses rotary cutters to remove material from a workpiece, creating flat surfaces, slots, gears, and complex contours.",
                working: "A rotating multi-tooth cutter removes material as the workpiece is fed against it. The workpiece moves in X, Y, and Z axes relative to the spindle. Various cutter types enable face milling, end milling, and profile milling.",
                domain: "Machining / Manufacturing",
                applications: [
                    "Flat surface machining",
                    "Slot and keyway cutting",
                    "Gear cutting",
                    "Die and mold making",
                    "Complex contours"
                ],
                specifications: {
                    "Types": "Vertical, Horizontal, Universal",
                    "Table Size": "200x800mm - 2000x6000mm",
                    "Spindle Speed": "50 - 6000 RPM",
                    "Power": "3 - 50 kW"
                }
            },
            {
                id: "grinding-machine",
                name: "Grinding Machine",
                description: "A machine tool that uses an abrasive wheel to remove material and achieve fine surface finish and precise dimensions.",
                working: "An abrasive wheel rotating at high speed removes small amounts of material from the workpiece. The grinding wheel's abrasive particles act as multiple small cutting edges. Coolant prevents thermal damage and removes debris.",
                domain: "Precision Finishing",
                applications: [
                    "Surface finishing",
                    "Cylindrical grinding",
                    "Tool sharpening",
                    "Bearing races",
                    "Gear teeth finishing"
                ],
                specifications: {
                    "Types": "Surface, Cylindrical, Centerless",
                    "Wheel Speed": "20 - 60 m/s",
                    "Accuracy": "±0.001mm",
                    "Surface Finish": "Ra 0.1 - 1.6 µm"
                }
            },
            {
                id: "drilling-machine",
                name: "Drilling Machine",
                description: "A machine tool used to create cylindrical holes in workpieces using rotating drill bits.",
                working: "A rotating drill bit is fed axially into the workpiece. The cutting edges at the drill point remove material as chips. Flutes on the drill body evacuate chips and allow coolant access. Multiple spindle heads can drill several holes simultaneously.",
                domain: "Machining / Production",
                applications: [
                    "Hole making",
                    "Reaming",
                    "Tapping",
                    "Counterboring",
                    "Production drilling"
                ],
                specifications: {
                    "Types": "Sensitive, Radial, CNC",
                    "Drill Capacity": "1mm - 100mm",
                    "Spindle Speed": "100 - 5000 RPM",
                    "Spindle Travel": "100mm - 400mm"
                }
            },
            {
                id: "shaper-planer",
                name: "Shaper and Planer",
                description: "Machine tools that use single-point cutting tools with linear reciprocating motion to machine flat surfaces, grooves, and contours.",
                working: "In a shaper, the tool reciprocates while the workpiece feeds incrementally. In a planer, the workpiece reciprocates under a stationary tool that feeds between strokes. Both create flat surfaces through successive parallel cuts.",
                domain: "Machining",
                applications: [
                    "Flat surface machining",
                    "Keyway cutting",
                    "V-way machining",
                    "Large surface finishing",
                    "Dovetail cutting"
                ],
                specifications: {
                    "Shaper Stroke": "150mm - 900mm",
                    "Planer Table": "1000mm - 6000mm",
                    "Cutting Speed": "5 - 30 m/min",
                    "Feed": "0.5 - 5 mm/stroke"
                }
            },
            {
                id: "broaching-machine",
                name: "Broaching Machine",
                description: "A machine that uses a toothed tool (broach) pulled or pushed through a workpiece to remove material in a single pass.",
                working: "The broach has multiple teeth of progressively increasing size. As it passes through or over the workpiece, each tooth removes a small amount of material. The entire machining operation is completed in a single linear stroke.",
                domain: "Production Machining",
                applications: [
                    "Internal keyways",
                    "Splines and gears",
                    "Rifling in gun barrels",
                    "Complex internal shapes",
                    "External surface broaching"
                ],
                specifications: {
                    "Types": "Vertical, Horizontal",
                    "Force": "10 - 200 tonnes",
                    "Stroke": "500mm - 3000mm",
                    "Speed": "3 - 15 m/min"
                }
            },
            {
                id: "edm-machine",
                name: "EDM (Electrical Discharge Machine)",
                description: "A machining process that removes material using electrical sparks between an electrode and workpiece, capable of machining hard materials.",
                working: "Electrical discharges (sparks) between the electrode and workpiece erode material in a controlled manner. The process occurs in dielectric fluid that flushes debris and cools the area. No mechanical force is applied to the workpiece.",
                domain: "Precision Manufacturing",
                applications: [
                    "Die and mold making",
                    "Aerospace components",
                    "Medical devices",
                    "Hardened steel machining",
                    "Complex cavities"
                ],
                specifications: {
                    "Types": "Sinker EDM, Wire EDM",
                    "Accuracy": "±0.005mm",
                    "Surface Finish": "Ra 0.2 - 3 µm",
                    "Wire Diameter": "0.05 - 0.3mm"
                }
            },
            {
                id: "laser-cutter",
                name: "Laser Cutting Machine",
                description: "A machine that uses a focused laser beam to cut, engrave, or mark materials with high precision and speed.",
                working: "A high-power laser beam is focused to a small spot on the material surface. The concentrated energy melts, burns, or vaporizes the material. Assist gas blows away molten material. CNC controls guide the beam path.",
                domain: "Sheet Metal / Manufacturing",
                applications: [
                    "Sheet metal cutting",
                    "Precision parts",
                    "Signage and displays",
                    "Automotive components",
                    "Medical device parts"
                ],
                specifications: {
                    "Laser Types": "CO2, Fiber, Nd:YAG",
                    "Power": "500W - 30kW",
                    "Cutting Speed": "Up to 40 m/min",
                    "Positioning Accuracy": "±0.05mm"
                }
            },
            {
                id: "waterjet-cutter",
                name: "Waterjet Cutting Machine",
                description: "A machine that uses a high-pressure jet of water, often mixed with abrasive particles, to cut virtually any material.",
                working: "Water is pressurized to extreme levels (up to 6000 bar) and forced through a tiny orifice creating a supersonic jet. For hard materials, abrasive garnet particles are added. The jet erodes material along the programmed path.",
                domain: "Manufacturing / Fabrication",
                applications: [
                    "Metal cutting",
                    "Stone and tile cutting",
                    "Glass cutting",
                    "Composite materials",
                    "Food processing"
                ],
                specifications: {
                    "Pressure": "3000 - 6000 bar",
                    "Orifice Diameter": "0.1 - 0.5mm",
                    "Cutting Thickness": "Up to 300mm",
                    "Accuracy": "±0.1mm"
                }
            },
            {
                id: "3d-printer",
                name: "3D Printer (Additive Manufacturing)",
                description: "A machine that creates three-dimensional objects by depositing material layer by layer based on digital models.",
                working: "A digital 3D model is sliced into thin layers. The printer deposits material (plastic, metal, resin) one layer at a time, building up the object. Technologies include FDM, SLA, SLS, and metal powder bed fusion.",
                domain: "Prototyping / Manufacturing",
                applications: [
                    "Rapid prototyping",
                    "Custom medical implants",
                    "Aerospace components",
                    "Tooling and fixtures",
                    "End-use parts"
                ],
                specifications: {
                    "Technologies": "FDM, SLA, SLS, DMLS",
                    "Build Volume": "100mm - 1000mm",
                    "Layer Thickness": "0.02 - 0.3mm",
                    "Materials": "PLA, ABS, Nylon, Metals"
                }
            },
            {
                id: "injection-molding",
                name: "Injection Molding Machine",
                description: "A manufacturing machine that produces plastic parts by injecting molten material into a mold cavity under high pressure.",
                working: "Plastic pellets are fed into a heated barrel where a screw melts and homogenizes the material. The screw then acts as a plunger, injecting molten plastic into a closed mold. After cooling, the mold opens and the part is ejected.",
                domain: "Plastics Manufacturing",
                applications: [
                    "Consumer products",
                    "Automotive components",
                    "Medical devices",
                    "Electronics housings",
                    "Packaging"
                ],
                specifications: {
                    "Clamping Force": "50 - 6000 tonnes",
                    "Shot Size": "10 - 10000 g",
                    "Injection Pressure": "1000 - 2000 bar",
                    "Cycle Time": "5 - 60 seconds"
                }
            },
            {
                id: "press-brake",
                name: "Press Brake",
                description: "A machine tool for bending sheet metal using a punch and die system, creating precise angular bends in sheet and plate material.",
                working: "Sheet metal is positioned between a punch (upper tool) and die (lower tool). The ram forces the punch down, pressing the sheet into the die cavity. The resulting bend angle depends on punch depth and tooling geometry.",
                domain: "Sheet Metal Fabrication",
                applications: [
                    "Metal enclosures",
                    "Structural components",
                    "HVAC ductwork",
                    "Automotive panels",
                    "Appliance housings"
                ],
                specifications: {
                    "Bending Force": "30 - 4000 tonnes",
                    "Bending Length": "1m - 8m",
                    "Accuracy": "±0.1° angle",
                    "Control": "CNC with backgauge"
                }
            },
            {
                id: "shearing-machine",
                name: "Shearing Machine",
                description: "A machine that cuts sheet metal by applying shearing force between two blades, producing straight cuts.",
                working: "The sheet is held by a clamp while the upper blade descends past the fixed lower blade. The blade clearance and rake angle determine cut quality. The shearing action creates a clean cut through the material thickness.",
                domain: "Sheet Metal Processing",
                applications: [
                    "Sheet metal blanking",
                    "Plate cutting",
                    "Bar and angle cutting",
                    "Preparation for forming",
                    "Scrap processing"
                ],
                specifications: {
                    "Cutting Length": "1m - 6m",
                    "Capacity": "1mm - 25mm steel",
                    "Blade Gap": "5-10% of thickness",
                    "Strokes": "10 - 60 per minute"
                }
            }
        ]
    },

    // ==========================================================================
    // FLUID SYSTEMS
    // ==========================================================================
    fluid: {
        name: "Fluid Systems",
        icon: "fas fa-water",
        description: "Equipment for controlling, transporting, and processing fluids in industrial and civil applications",
        machines: [
            {
                id: "gate-valve",
                name: "Gate Valve",
                description: "A valve that controls flow by lifting a gate out of the fluid path, designed for fully open or fully closed service with minimal pressure drop.",
                working: "A flat or wedge-shaped gate moves perpendicular to the flow direction. When fully open, the flow path is unobstructed. The handwheel or actuator moves the stem which raises or lowers the gate via threaded connection.",
                domain: "Pipeline / Process Control",
                applications: [
                    "Water mains",
                    "Oil and gas pipelines",
                    "Isolation service",
                    "Fire protection systems",
                    "Industrial processes"
                ],
                specifications: {
                    "Types": "Rising stem, Non-rising stem",
                    "Size Range": "DN15 - DN2000",
                    "Pressure Class": "150 - 2500",
                    "Materials": "Cast iron, Steel, Stainless"
                }
            },
            {
                id: "ball-valve",
                name: "Ball Valve",
                description: "A quarter-turn valve using a spherical disc with a bore to control flow, offering quick operation and good sealing.",
                working: "A spherical ball with a hole through the center rotates 90° between open and closed positions. Soft seats seal against the ball surface. Full bore designs provide unrestricted flow when open.",
                domain: "Process Control / Plumbing",
                applications: [
                    "Process isolation",
                    "Natural gas service",
                    "Compressed air systems",
                    "Water systems",
                    "Chemical processing"
                ],
                specifications: {
                    "Types": "Full bore, Reduced bore, V-port",
                    "Size Range": "DN6 - DN900",
                    "Pressure Rating": "PN16 - PN420",
                    "Operation": "Manual, Pneumatic, Electric"
                }
            },
            {
                id: "globe-valve",
                name: "Globe Valve",
                description: "A valve with a spherical body containing a movable plug that regulates flow by controlling the opening size, ideal for throttling applications.",
                working: "A plug moves toward or away from a seat ring to modulate flow. The flow path changes direction through the valve body. Linear motion of the stem provides precise control of the flow area and rate.",
                domain: "Process Control",
                applications: [
                    "Flow regulation",
                    "Steam systems",
                    "Cooling water",
                    "Fuel oil systems",
                    "Process control"
                ],
                specifications: {
                    "Types": "Straight, Angle, Y-pattern",
                    "Size Range": "DN15 - DN400",
                    "Flow Characteristic": "Linear, Equal percentage",
                    "Pressure Class": "150 - 2500"
                }
            },
            {
                id: "check-valve",
                name: "Check Valve (Non-Return Valve)",
                description: "A valve that allows flow in one direction only, automatically closing to prevent backflow when flow reverses.",
                working: "Internal elements (swing disc, ball, or spring-loaded disc) open when forward pressure exceeds back pressure. Reverse flow or pressure causes the element to close against the seat, preventing backflow.",
                domain: "Pipeline Protection",
                applications: [
                    "Pump discharge",
                    "Water hammer prevention",
                    "Compressor systems",
                    "Medical gas systems",
                    "Sewage systems"
                ],
                specifications: {
                    "Types": "Swing, Lift, Tilting disc, Dual plate",
                    "Size Range": "DN15 - DN2000",
                    "Cracking Pressure": "0.01 - 1 bar",
                    "Materials": "Bronze, Steel, PVC"
                }
            },
            {
                id: "butterfly-valve",
                name: "Butterfly Valve",
                description: "A quarter-turn valve using a rotating disc to control flow, offering compact design and low pressure drop for large pipe sizes.",
                working: "A circular disc rotates on a shaft perpendicular to the flow. At 0° the disc blocks flow; at 90° it aligns with flow. Intermediate positions provide throttling. Resilient or metal seats seal around the disc edge.",
                domain: "Large Flow Control",
                applications: [
                    "Water treatment",
                    "HVAC systems",
                    "Chemical processing",
                    "Food and beverage",
                    "Power plants"
                ],
                specifications: {
                    "Types": "Concentric, Double offset, Triple offset",
                    "Size Range": "DN50 - DN3000",
                    "Pressure Class": "PN10 - PN40",
                    "Operation": "Manual, Gear, Actuated"
                }
            },
            {
                id: "control-valve",
                name: "Control Valve",
                description: "An automated valve that modulates fluid flow in response to signals from a controller, maintaining process variables at setpoint.",
                working: "A controller signal (4-20mA or digital) positions the valve via pneumatic, electric, or hydraulic actuator. The valve trim design determines flow characteristics. Positioners ensure accurate valve positioning.",
                domain: "Process Automation",
                applications: [
                    "Flow control loops",
                    "Pressure regulation",
                    "Temperature control",
                    "Level control",
                    "Batch processes"
                ],
                specifications: {
                    "Types": "Globe, Rotary, Eccentric plug",
                    "Cv Range": "0.01 - 10,000",
                    "Actuators": "Pneumatic, Electric, Hydraulic",
                    "Characteristics": "Linear, Equal %, Quick opening"
                }
            },
            {
                id: "pressure-relief-valve",
                name: "Pressure Relief Valve",
                description: "A safety device that automatically opens to release excess pressure, protecting equipment and personnel from overpressure events.",
                working: "A spring-loaded disc seals against a nozzle at normal pressures. When system pressure exceeds the set pressure, force on the disc overcomes spring force and the valve opens, relieving pressure until it drops below the reseat pressure.",
                domain: "Safety Systems",
                applications: [
                    "Pressure vessel protection",
                    "Boiler safety",
                    "Compressor systems",
                    "Process equipment",
                    "Hydraulic systems"
                ],
                specifications: {
                    "Types": "Spring-loaded, Pilot-operated",
                    "Set Pressure": "0.5 - 400 bar",
                    "Size Range": "DN15 - DN400",
                    "Standards": "ASME, API 520/526"
                }
            },
            {
                id: "pipeline",
                name: "Pipeline System",
                description: "A network of pipes, fittings, and components designed to transport fluids over distances, from industrial plants to cross-country transmission.",
                working: "Pipes provide the conduit for fluid flow. Pumps or compressors provide energy to move the fluid. Valves control flow. Supports and anchors manage loads. Cathodic protection and coatings prevent corrosion.",
                domain: "Fluid Transportation",
                applications: [
                    "Oil and gas transmission",
                    "Water distribution",
                    "Industrial processes",
                    "District heating",
                    "Slurry transport"
                ],
                specifications: {
                    "Pipe Materials": "Steel, HDPE, PVC, Ductile iron",
                    "Diameter Range": "DN15 - DN3000",
                    "Pressure Classes": "PN6 - PN400",
                    "Design Codes": "ASME B31, EN 13480"
                }
            },
            {
                id: "hydraulic-cylinder",
                name: "Hydraulic Cylinder",
                description: "A mechanical actuator that converts hydraulic pressure into linear force and motion, used in industrial and mobile equipment.",
                working: "Pressurized hydraulic fluid enters the cylinder, acting on a piston. The force generated equals pressure times piston area. The piston moves, extending or retracting the rod. Seals prevent leakage between chambers.",
                domain: "Hydraulic Systems",
                applications: [
                    "Construction equipment",
                    "Industrial presses",
                    "Material handling",
                    "Agricultural machinery",
                    "Aerospace systems"
                ],
                specifications: {
                    "Types": "Single/Double acting, Telescopic",
                    "Bore Size": "25mm - 500mm",
                    "Pressure Rating": "Up to 350 bar",
                    "Stroke": "Up to 6000mm"
                }
            },
            {
                id: "hydraulic-power-unit",
                name: "Hydraulic Power Unit (HPU)",
                description: "A self-contained system that generates, controls, and delivers hydraulic power to actuators and other hydraulic devices.",
                working: "An electric motor or engine drives a hydraulic pump that draws fluid from a reservoir and pressurizes it. Directional valves route fluid to actuators. Relief valves limit maximum pressure. Coolers and filters maintain fluid condition.",
                domain: "Hydraulic Systems",
                applications: [
                    "Industrial machinery",
                    "Mobile equipment",
                    "Press systems",
                    "Testing equipment",
                    "Marine steering"
                ],
                specifications: {
                    "Power": "1 - 500 kW",
                    "Pressure": "70 - 350 bar",
                    "Flow Rate": "5 - 1000 L/min",
                    "Reservoir Size": "20 - 5000 L"
                }
            },
            {
                id: "flow-meter",
                name: "Flow Meter",
                description: "An instrument that measures the rate or quantity of fluid flowing through a pipe or channel.",
                working: "Various principles measure flow: differential pressure across a restriction, electromagnetic induction in conductive fluids, ultrasonic transit time, vortex shedding frequency, positive displacement, and mass flow (Coriolis).",
                domain: "Process Measurement",
                applications: [
                    "Custody transfer",
                    "Process control",
                    "Water metering",
                    "HVAC systems",
                    "Chemical batching"
                ],
                specifications: {
                    "Types": "Orifice, Electromagnetic, Ultrasonic, Coriolis",
                    "Accuracy": "±0.1% - ±2%",
                    "Turndown": "10:1 - 100:1",
                    "Size Range": "DN6 - DN3000"
                }
            },
            {
                id: "pressure-gauge",
                name: "Pressure Gauge / Transmitter",
                description: "Instruments that measure and indicate or transmit fluid pressure for monitoring and control purposes.",
                working: "Pressure acts on a sensing element (Bourdon tube, diaphragm, or strain gauge). Mechanical gauges convert this to pointer movement. Transmitters convert pressure to electrical signals (4-20mA, HART, digital) for remote monitoring.",
                domain: "Process Measurement",
                applications: [
                    "Process monitoring",
                    "HVAC systems",
                    "Hydraulic systems",
                    "Boiler plants",
                    "Compressor systems"
                ],
                specifications: {
                    "Types": "Bourdon tube, Diaphragm, Electronic",
                    "Range": "Vacuum - 10,000 bar",
                    "Accuracy": "±0.1% - ±2.5%",
                    "Output": "Display, 4-20mA, Digital"
                }
            }
        ]
    },

    // ==========================================================================
    // THERMAL SYSTEMS
    // ==========================================================================
    thermal: {
        name: "Thermal Systems",
        icon: "fas fa-fire",
        description: "Equipment for heat transfer, thermal processing, and temperature control in industrial applications",
        machines: [
            {
                id: "shell-tube-hx",
                name: "Shell and Tube Heat Exchanger",
                description: "A heat exchanger with tubes enclosed in a cylindrical shell, allowing heat transfer between two fluids without mixing.",
                working: "One fluid flows through the tubes while another flows around them in the shell. Heat transfers through the tube walls. Baffles direct shell-side flow and increase heat transfer. Multiple passes can be configured.",
                domain: "Process Heat Transfer",
                applications: [
                    "Oil refineries",
                    "Chemical plants",
                    "Power generation",
                    "HVAC systems",
                    "Marine applications"
                ],
                specifications: {
                    "Types": "Fixed tube, U-tube, Floating head",
                    "Heat Duty": "10 kW - 100 MW",
                    "Pressure": "Up to 300 bar",
                    "Design Codes": "TEMA, ASME"
                }
            },
            {
                id: "plate-hx",
                name: "Plate Heat Exchanger",
                description: "A compact heat exchanger using corrugated metal plates to transfer heat between two fluids with high efficiency.",
                working: "Thin corrugated plates are stacked with alternating hot and cold fluid channels. The corrugations create turbulence and increase surface area. Gaskets or brazing seal the plate pack.",
                domain: "HVAC / Process Industry",
                applications: [
                    "HVAC heating/cooling",
                    "Food and beverage pasteurization",
                    "Pharmaceutical processes",
                    "District heating",
                    "Marine systems"
                ],
                specifications: {
                    "Types": "Gasketed, Brazed, Welded",
                    "Heat Duty": "1 kW - 50 MW",
                    "Plate Materials": "SS, Titanium, Hastelloy",
                    "Compactness": "150-700 m²/m³"
                }
            },
            {
                id: "air-cooled-hx",
                name: "Air Cooled Heat Exchanger",
                description: "A heat exchanger that uses ambient air to cool process fluids, eliminating the need for cooling water.",
                working: "Process fluid flows through finned tubes while fans force ambient air across the tube bundle. Extended surfaces (fins) increase heat transfer area to compensate for air's poor heat transfer coefficient.",
                domain: "Process Cooling",
                applications: [
                    "Refineries",
                    "Gas processing plants",
                    "Power generation",
                    "Compressor cooling",
                    "Remote locations"
                ],
                specifications: {
                    "Types": "Forced draft, Induced draft",
                    "Heat Duty": "100 kW - 100 MW",
                    "Approach Temperature": "10-15°C above ambient",
                    "Fin Types": "Tension-wound, Embedded, Extruded"
                }
            },
            {
                id: "fire-tube-boiler",
                name: "Fire Tube Boiler",
                description: "A boiler where hot combustion gases pass through tubes surrounded by water, generating steam for process or heating applications.",
                working: "Fuel is burned in a furnace (first pass). Hot gases travel through tubes immersed in water (second and third passes). Heat transfers from gases to water, producing steam collected in the steam space above water level.",
                domain: "Steam Generation",
                applications: [
                    "Industrial processes",
                    "Building heating",
                    "Laundries",
                    "Food processing",
                    "Small power generation"
                ],
                specifications: {
                    "Capacity": "100 kg/h - 25,000 kg/h steam",
                    "Pressure": "Up to 25 bar",
                    "Efficiency": "80% - 92%",
                    "Fuel": "Gas, Oil, Dual fuel"
                }
            },
            {
                id: "water-tube-boiler",
                name: "Water Tube Boiler",
                description: "A boiler where water flows through tubes surrounded by hot combustion gases, capable of higher pressures and steam output.",
                working: "Water circulates through tubes exposed to combustion gases. Heat vaporizes water into steam collected in a drum. Natural or forced circulation moves water through the system. Superheaters can add additional heat.",
                domain: "Power Generation / Industry",
                applications: [
                    "Power plants",
                    "Process steam",
                    "Combined heat and power",
                    "Large industrial facilities",
                    "District heating"
                ],
                specifications: {
                    "Capacity": "1 - 3000 tonnes/h steam",
                    "Pressure": "Up to 300 bar",
                    "Temperature": "Up to 600°C superheated",
                    "Efficiency": "85% - 95%"
                }
            },
            {
                id: "condenser",
                name: "Steam Condenser",
                description: "A heat exchanger that converts steam back to liquid water by removing latent heat, essential for power plant efficiency.",
                working: "Steam enters the condenser and contacts cold surfaces (tubes with cooling water). Steam condenses on tube surfaces, releasing latent heat to cooling water. Vacuum conditions lower condensing temperature, improving turbine efficiency.",
                domain: "Power Generation",
                applications: [
                    "Steam power plants",
                    "Process condensation",
                    "Refrigeration systems",
                    "Desalination plants",
                    "Chemical processing"
                ],
                specifications: {
                    "Types": "Surface, Jet, Evaporative",
                    "Heat Load": "10 MW - 2000 MW",
                    "Vacuum": "5 - 10 kPa absolute",
                    "Cooling Water Temp Rise": "5-15°C"
                }
            },
            {
                id: "cooling-tower",
                name: "Cooling Tower",
                description: "A heat rejection device that extracts waste heat from circulating water to the atmosphere through evaporative cooling.",
                working: "Warm water is distributed over fill media while air flows through (natural or forced draft). Evaporation of a small portion of water removes heat from the remaining water. Cooled water is collected in a basin for recirculation.",
                domain: "Industrial Cooling",
                applications: [
                    "Power plant condenser cooling",
                    "HVAC systems",
                    "Industrial processes",
                    "Refineries",
                    "Data centers"
                ],
                specifications: {
                    "Types": "Natural draft, Mechanical draft",
                    "Capacity": "50 - 50,000 kW",
                    "Approach Temperature": "3-8°C",
                    "Range": "5-15°C"
                }
            },
            {
                id: "industrial-furnace",
                name: "Industrial Furnace",
                description: "A heating device for high-temperature industrial processes including heat treatment, melting, and material processing.",
                working: "Fuel combustion or electric elements generate heat within an insulated chamber. Temperature is controlled by adjusting energy input. Atmosphere control (protective, reducing, oxidizing) may be required for metallurgical processes.",
                domain: "Heat Treatment / Metallurgy",
                applications: [
                    "Heat treatment",
                    "Metal melting",
                    "Ceramic firing",
                    "Glass making",
                    "Waste incineration"
                ],
                specifications: {
                    "Types": "Batch, Continuous, Rotary",
                    "Temperature": "Up to 1800°C",
                    "Heat Source": "Gas, Oil, Electric",
                    "Atmosphere": "Air, Inert, Reducing"
                }
            },
            {
                id: "dryer",
                name: "Industrial Dryer",
                description: "Equipment that removes moisture from materials using heat and/or airflow, essential in many manufacturing processes.",
                working: "Material is exposed to heated air or contact with hot surfaces. Moisture evaporates from the material surface. Air circulation removes humid air and replenishes with dry air. Various designs suit different materials and throughputs.",
                domain: "Process Industry",
                applications: [
                    "Food processing",
                    "Chemical manufacturing",
                    "Pharmaceutical production",
                    "Paper making",
                    "Mineral processing"
                ],
                specifications: {
                    "Types": "Rotary, Spray, Fluidized bed, Tray",
                    "Temperature": "50°C - 800°C",
                    "Evaporation Rate": "10 - 50,000 kg/h",
                    "Heat Source": "Steam, Gas, Electric"
                }
            },
            {
                id: "chiller",
                name: "Industrial Chiller",
                description: "A refrigeration system that removes heat from a liquid, providing chilled water or glycol for process cooling applications.",
                working: "A refrigeration cycle absorbs heat from process fluid in an evaporator. Compressor raises refrigerant pressure and temperature. Heat is rejected in an air-cooled or water-cooled condenser. Expansion valve completes the cycle.",
                domain: "Process Cooling",
                applications: [
                    "Plastic processing",
                    "Food and beverage",
                    "Pharmaceutical manufacturing",
                    "Laser cooling",
                    "HVAC systems"
                ],
                specifications: {
                    "Capacity": "1 - 10,000 kW",
                    "Chilled Water Temp": "5°C - 15°C",
                    "Refrigerants": "R134a, R407C, R410A, R744",
                    "Types": "Scroll, Screw, Centrifugal"
                }
            },
            {
                id: "autoclave",
                name: "Autoclave (Industrial)",
                description: "A pressure vessel used to process materials under elevated temperature and pressure, including sterilization and curing applications.",
                working: "The vessel is sealed and steam or inert gas is introduced. Pressure and temperature are raised to process conditions and held for the required duration. Controlled depressurization and cooling complete the cycle.",
                domain: "Processing / Sterilization",
                applications: [
                    "Medical sterilization",
                    "Composite curing",
                    "Rubber vulcanization",
                    "Wood treatment",
                    "Crystal growth"
                ],
                specifications: {
                    "Temperature": "Up to 400°C",
                    "Pressure": "Up to 70 bar",
                    "Diameter": "0.5m - 5m",
                    "Length": "1m - 30m"
                }
            },
            {
                id: "evaporator",
                name: "Industrial Evaporator",
                description: "Equipment that concentrates solutions by evaporating solvent (usually water), leaving behind a more concentrated product.",
                working: "Feed solution is heated, causing solvent to evaporate. Vapor is removed and may be condensed or used as heating steam in subsequent effects. Multiple effect designs reuse energy, improving efficiency.",
                domain: "Chemical / Food Processing",
                applications: [
                    "Desalination",
                    "Food concentration",
                    "Chemical recovery",
                    "Wastewater treatment",
                    "Pharmaceutical processing"
                ],
                specifications: {
                    "Types": "Falling film, Rising film, Forced circulation",
                    "Effects": "Single to Septuple effect",
                    "Evaporation Rate": "100 - 100,000 kg/h",
                    "Economy": "0.9 - 6 kg evap/kg steam"
                }
            },
            {
                id: "economizer",
                name: "Economizer",
                description: "A heat recovery device that preheats boiler feedwater using waste heat from flue gases, improving overall boiler efficiency.",
                working: "Hot flue gases leaving the boiler pass over tubes containing incoming feedwater. Heat transfers from gas to water, lowering flue gas temperature while raising feedwater temperature. This reduces fuel needed to generate steam.",
                domain: "Boiler Systems",
                applications: [
                    "Steam boilers",
                    "Power plants",
                    "Process heaters",
                    "Waste heat recovery",
                    "Combined heat and power"
                ],
                specifications: {
                    "Types": "Non-condensing, Condensing",
                    "Heat Recovery": "5% - 15% of boiler duty",
                    "Flue Gas Temp Reduction": "50-150°C",
                    "Feedwater Temp Rise": "20-50°C"
                }
            }
        ]
    }
};

// Category metadata for display purposes
const categoryInfo = {
    testing: {
        name: "Testing Machines",
        icon: "fas fa-vial",
        description: "Equipment used for testing material properties, strength, hardness, and durability",
        color: "#ef4444"
    },
    rotating: {
        name: "Rotating Machinery",
        icon: "fas fa-sync-alt",
        description: "Machines with rotating components for power generation, fluid handling, and mechanical power transmission",
        color: "#f59e0b"
    },
    structural: {
        name: "Structural Systems",
        icon: "fas fa-archway",
        description: "Load-bearing structures and components used in civil and mechanical engineering construction",
        color: "#22c55e"
    },
    heavy: {
        name: "Heavy Equipment",
        icon: "fas fa-truck-loading",
        description: "Large machinery used for construction, material handling, and industrial operations",
        color: "#3b82f6"
    },
    manufacturing: {
        name: "Manufacturing Machines",
        icon: "fas fa-industry",
        description: "Machines used in production, machining, and manufacturing processes",
        color: "#8b5cf6"
    },
    fluid: {
        name: "Fluid Systems",
        icon: "fas fa-water",
        description: "Equipment for controlling, transporting, and processing fluids in industrial and civil applications",
        color: "#06b6d4"
    },
    thermal: {
        name: "Thermal Systems",
        icon: "fas fa-fire",
        description: "Equipment for heat transfer, thermal processing, and temperature control in industrial applications",
        color: "#ec4899"
    }
};
