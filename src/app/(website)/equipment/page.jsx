import EquipmentAccordion from "@/app/components/EquipmentAccordion";

const astroEquipment = {
  Scope: {
    evostar72ED: {
      name: "Skywatcher Evostar 72ED",
    },
    explorer130PDS: {
      name: "Skywatcher Explorer 130PDS",
    },
    GT71ii: {
      name: "William Optics GT71 II",
    },
  },
  Mount: {
    heq5pro: {
      name: "Skywatcher HEQ5 Pro",
    },
  },
  Camera: {
    "533MCPRO": {
      name: "ZWO ASI 533MC Pro",
    },
    "533MMPRO": {
      name: "ZWO ASI 533MM Pro",
    },
  },
  Filters: {
    lExtreme: {
      name: "Optolong L-Extreme",
    },
    lPro: {
      name: "Optolong L-Pro",
    },
    optolongLRGB: {
      name: "Optolong LRGB Filter Set",
    },
    antliaEdge: {
      name: "Antlia 4.5nm Edge SHO",
    },
  },
  "Guide Scope": {
    svbony60mm: {
      name: "SVBony 60mm Guidescope",
    },
  },
  "Guide Camera": {
    "120mmMini": {
      name: "ZWO ASI 110MM Mini",
    },
    "220mmMini": {
      name: "ZWO ASI 220MM Mini",
    },
  },
  Focuser: {
    zwoEAF: {
      name: "ZWO EAF",
    },
  },
  "Filter Wheel": {
    zwoEFW: {
      name: "ZWO EFW 8 x 1.25",
    },
  },
  "Image Capture": {
    asiairplus: {
      name: "ZWO ASI Air Plus",
    },
  },
  Software: {
    affinity: {
      name: "Affinity Photo",
    },
    pixinsight: {
      name: "Pixinsight",
    },
  },
};

const daytimeEquipment = {
  Camera: {
    D3300: {
      name: "Nikon D3300",
    },
    D750: {
      name: "Nikon D750",
    },
    Z7II: {
      name: "Nikon Z7II",
    },
  },
  Lens: {
    "Tokina 11-16mm": {
      name: "Tokina 11-16mm F/2.8 AT-X116 PRO DXII",
    },
    "Tamron 24-70mm": {
      name: "Tamron 24-70 mm F2.8 VC USD",
    },
    "Nikon 50mm": {
      name: "Nikon AF-S Nikkor 50mm 1.8G",
    },
    "Nikon Z 24-70mm f4": {
      name: "Nikon Nikkor Z 24-70mm f/4 S",
    },
    "Nikon Z 24-120mm f4": {
      name: "Nikon Nikkor Z 24-120mm f/4 S",
    },
    "Samyang 14mm": {
      name: "Samyang 14mm F2.8 Nikon Z",
    },
    "Nikon 105mm MC": {
      name: "Nikon Nikkor Z MC 105mm f/2.8 VR S",
    },
    "Tamron 70-300mm": {
      name: "Tamron 70-300mm f/4.5-6.3 Di III RXD",
    },
  },
  Tripod: {
    manfrotto: {
      name: "Manfrotto Element MKII",
    },
  },
  Filters: {
    urth: {
      name: "Urth Magnetic 82mm Filter Set",
    },
  },
  Bag: {
    vanguardVeo: {
      name: "Vanguard VEO Active 46",
    },
  },
};

export default async function PhotographyPage() {
  return (
    <section className={"px-mobileXPadding lg:px-desktopXPadding"}>
      <h1 className={"text-almost-white my-4 text-3xl"}>Equipment</h1>
      <div className={"gap-4 md:flex"}>
        <EquipmentAccordion equipment={daytimeEquipment}>
          Photo Equipment
        </EquipmentAccordion>
        <EquipmentAccordion equipment={astroEquipment}>
          Astro Equipment
        </EquipmentAccordion>
      </div>
    </section>
  );
}
