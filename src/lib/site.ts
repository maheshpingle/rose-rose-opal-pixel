export const SITE = {
  name: "Poweraid India",
  legalName: "Poweraid (India) Private Limited",
  tagline: "Conveyor belt cleaning systems, built in Pune.",
  established: 1988,
  cin: "U29308MH1988PTC046313",
  roc: "RoC Pune",
  hsn: "8431",
  phone: "020-24222831",
  phoneAlt: "020-24252226",
  phoneHref: "tel:+912024222831",
  email: "poweraidmail@yahoo.com",
  emailHref: "mailto:poweraidmail@yahoo.com",
  addressLines: [
    "6, Parijat, Snehnagar",
    "Near Neelayam Theatre, Sane Guruji Marg",
    "Pune, Maharashtra 411030",
  ],
  directors: ["Anil Balwant Kashikar", "Sushama Anil Kashikar"],
} as const;

export const NAV = [
  { to: "/products", label: "Products" },
  { to: "/applications", label: "Applications" },
  { to: "/sizing", label: "Sizing" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
