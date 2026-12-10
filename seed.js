// Starter guides for common Audi TT RS (8J, 2.5 TFSI 5-cylinder) issues.
// These are general community-style notes, NOT the official workshop manual.
// Always confirm torque specs, part numbers and procedures for your exact car (VIN).

export const seedGuides = [
  {
    title: "Misfire / failing ignition coil",
    category: "Engine",
    difficulty: 1,
    time: "30 min",
    diy: true,
    symptoms: "Rough idle, juddering under load, flashing engine light, fault codes P0300–P0305.",
    tools: ["OBD2 scanner or VCDS", "Coil pack puller (or careful hands)", "Torx/socket set"],
    parts: ["Ignition coil (many owners fit the later 'red top' revision)", "Spark plugs if due"],
    steps: [
      "Let the engine cool down completely.",
      "Read the fault codes. P030X tells you the cylinder (e.g. P0303 = cylinder 3).",
      "Remove the engine cover and find the coil for that cylinder.",
      "Swap that coil with one from another cylinder, clear the codes and drive.",
      "If the misfire moves to the new cylinder, the coil is bad. If it stays, check the spark plug or injector.",
      "Unplug the connector, pull the coil straight up and fit the new one.",
      "Clear codes and test drive."
    ],
    warnings: "If one coil has failed and the others are old, consider replacing all five. Check plug gap and condition while you are in there."
  },
  {
    title: "Loss of boost: diverter valve failure",
    category: "Turbo / Boost",
    difficulty: 2,
    time: "1 hr",
    diy: true,
    symptoms: "Car feels flat, boost drops off under load, fluttering or hissing noise, underboost code P0299.",
    tools: ["OBD2 scanner or VCDS", "Socket and Torx set", "Torch"],
    parts: ["Diverter valve (latest OEM revision or an aftermarket piston-type valve)"],
    steps: [
      "Log boost (actual vs requested) with VCDS or a logger to confirm underboost.",
      "Check intake pipes and intercooler hoses for splits or loose clamps first; they are cheaper to fix.",
      "Locate the electronic diverter valve on the turbo housing.",
      "Unplug the connector and remove the mounting screws.",
      "Inspect the diaphragm. A tear or stretched rubber confirms the fault.",
      "Fit the new valve with a new gasket/O-ring and torque the screws to spec.",
      "Clear codes and re-log boost to confirm."
    ],
    warnings: "Access around the turbo is tight and it gets very hot. Work only on a cold engine."
  },
  {
    title: "PCV / oil separator diaphragm failure",
    category: "Engine",
    difficulty: 2,
    time: "1–2 hrs",
    diy: true,
    symptoms: "Whistling or howling at idle, high or hunting idle, lean codes (P0171), oil consumption, hard to remove oil filler cap with engine running.",
    tools: ["Socket set", "Torx set", "Pick tool"],
    parts: ["PCV valve / oil separator diaphragm or complete unit"],
    steps: [
      "Quick test: with engine idling, slowly remove the oil filler cap. Strong suction pulling the cap down usually means a failed PCV diaphragm.",
      "Turn the engine off and let it cool.",
      "Locate the PCV / oil separator unit on the engine.",
      "Remove the connected breather hoses and the mounting screws.",
      "Replace the diaphragm or the whole unit.",
      "Refit hoses, clear any lean codes, and re-check idle and filler cap suction."
    ],
    warnings: "Check all breather hoses at the same time; old plastic can crack when disturbed."
  },
  {
    title: "Carbon build-up on intake valves",
    category: "Engine",
    difficulty: 4,
    time: "Half day+",
    diy: false,
    symptoms: "Cold-start misfires, rough idle, gradual loss of power. Common on direct-injection engines at higher mileage.",
    tools: ["Workshop: walnut blasting kit, intake manifold gaskets"],
    parts: ["Intake manifold gaskets", "Walnut shell media"],
    steps: [
      "Rule out coils and plugs first; they cause similar symptoms.",
      "Remove the intake manifold to access the intake ports.",
      "Inspect the valves. Heavy black deposits confirm carbon build-up.",
      "Rotate the engine so each cylinder's valves are closed, then walnut-blast the ports.",
      "Vacuum out all media thoroughly before refitting.",
      "Refit the intake with new gaskets and clear adaptations if needed."
    ],
    warnings: "Best done by a workshop with the right equipment. Leaving blasting media in the port can damage the engine."
  },
  {
    title: "Haldex (AWD) oil and filter service",
    category: "Drivetrain",
    difficulty: 2,
    time: "1 hr",
    diy: true,
    symptoms: "Car behaves like front-wheel drive, wheelspin off the line, Haldex pump fault codes. Often caused by a skipped service.",
    tools: ["Car lifted level (ramps/jack stands)", "Fluid pump", "Torx/hex sockets", "Drain tray"],
    parts: ["Haldex oil", "Haldex filter", "Drain/fill plug seals"],
    steps: [
      "Lift the car safely and keep it level.",
      "Locate the Haldex unit at the rear differential.",
      "Remove the fill plug first (so you know you can refill), then the drain plug.",
      "Drain the old oil and remove the filter.",
      "Fit the new filter and the drain plug with a new seal.",
      "Pump in fresh Haldex oil until it reaches the fill hole, then refit the fill plug.",
      "Use VCDS to check the Haldex pump runs and there are no faults."
    ],
    warnings: "Check the service interval for your car. A clogged filter can kill the Haldex pump, which is a much bigger bill."
  },
  {
    title: "Magnetic Ride damper fault",
    category: "Suspension",
    difficulty: 3,
    time: "2–3 hrs per axle",
    diy: true,
    symptoms: "Suspension warning light, harsh or crashy ride, knocking over bumps, oily leaking damper.",
    tools: ["VCDS", "Spring compressor", "Jack and stands", "Socket set"],
    parts: ["Magnetic Ride damper (or full coilover kit if converting)"],
    steps: [
      "Scan the suspension module to see which damper is reporting a fault.",
      "Inspect all four dampers for oil leaks and damaged wiring connectors.",
      "Check the connector at the top of the faulty damper before buying parts.",
      "Remove the wheel, unplug the damper and remove it from the car.",
      "Swap the damper (compress the spring safely if it is a strut).",
      "Refit, clear codes and test drive."
    ],
    warnings: "Converting to non-magnetic coilovers needs the system coded out or the light will stay on. Spring compressors can be dangerous if used wrong."
  },
  {
    title: "Rattle on cold start: timing chain check",
    category: "Engine",
    difficulty: 5,
    time: "Workshop job",
    diy: false,
    symptoms: "Rattle for a few seconds on cold start, timing / cam position correlation codes.",
    tools: ["VCDS for cam/crank correlation values"],
    parts: ["Diagnosis first; parts depend on findings"],
    steps: [
      "Record when the noise happens (cold start only? how long?).",
      "Read codes and check cam/crank correlation values with VCDS.",
      "Check oil level and quality; low or old oil makes tensioner noise worse.",
      "Take the readings and a video of the noise to a specialist."
    ],
    warnings: "On this engine the timing chain sits at the gearbox end, so the work is big and usually means removing the engine/gearbox. Do not ignore the noise."
  },
  {
    title: "Front brake pads and discs",
    category: "Brakes",
    difficulty: 2,
    time: "1–2 hrs",
    diy: true,
    symptoms: "Pad wear warning light, grinding or squealing, vibration under braking, lip on disc edge.",
    tools: ["Jack and stands", "Torque wrench", "Piston retraction tool", "Brake cleaner", "Socket set"],
    parts: ["Pads", "Discs", "Wear sensor (replace if triggered)"],
    steps: [
      "Loosen wheel bolts, lift the car and support it on stands.",
      "Remove the wheel and the pad retaining pins/clips.",
      "Remove the pads and push the caliper pistons back carefully.",
      "Remove the caliper if replacing discs, then remove the disc.",
      "Clean the hub face, fit the new disc and refit the caliper.",
      "Fit new pads and the wear sensor, refit pins/clips.",
      "Torque everything to spec, pump the pedal before driving, then bed the pads in."
    ],
    warnings: "Brakes are safety critical. If you are unsure about anything, get them checked by a professional."
  },
  {
    title: "Flat battery / parasitic drain",
    category: "Electrical",
    difficulty: 2,
    time: "1–2 hrs",
    diy: true,
    symptoms: "Car will not start after sitting a few days, random electrical faults, low voltage warnings.",
    tools: ["Multimeter", "Battery charger"],
    parts: ["Battery (if it fails a load test)"],
    steps: [
      "Fully charge the battery and have it load tested. Many 'drains' are just a tired battery.",
      "Check charging voltage with the engine running (roughly 13.8–14.7 V).",
      "For a drain test: lock the car and wait for the modules to sleep (can take 30+ minutes).",
      "Measure current draw with the multimeter in series on the negative terminal.",
      "If draw is high, pull fuses one at a time to find the circuit responsible."
    ],
    warnings: "Opening a door or the boot wakes the modules up and resets the sleep timer."
  }
];
