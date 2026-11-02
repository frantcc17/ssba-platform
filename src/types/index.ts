export type NavItem = {
  title: string;
  href: string;
  external?: boolean;
  /** Trazo SVG (24×24, stroke) opcional que acompaña al enlace. */
  icon?: string;
  children?: NavItem[];
};

export * from "./passport";
export * from "./content";
