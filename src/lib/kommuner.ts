export interface Kommun {
  name: string;
  rate: number; // total kommunalskatt inkl. landsting
}

export const kommuner: Kommun[] = [
  { name: "Genomsnitt", rate: 32.41 },
  { name: "Stockholm", rate: 30.33 },
  { name: "Göteborg", rate: 33.22 },
  { name: "Malmö", rate: 33.74 },
  { name: "Uppsala", rate: 32.93 },
  { name: "Linköping", rate: 32.60 },
  { name: "Örebro", rate: 33.65 },
  { name: "Västerås", rate: 32.29 },
  { name: "Helsingborg", rate: 31.94 },
  { name: "Norrköping", rate: 33.60 },
  { name: "Jönköping", rate: 32.81 },
  { name: "Umeå", rate: 34.52 },
  { name: "Lund", rate: 32.57 },
  { name: "Borås", rate: 33.21 },
  { name: "Huddinge", rate: 32.03 },
  { name: "Eskilstuna", rate: 33.11 },
  { name: "Södertälje", rate: 32.53 },
  { name: "Halmstad", rate: 32.58 },
  { name: "Växjö", rate: 32.69 },
  { name: "Karlstad", rate: 33.83 },
  { name: "Täby", rate: 29.68 },
];
