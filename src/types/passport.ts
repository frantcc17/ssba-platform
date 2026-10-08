export type PassportLevel =
  | "Member"
  | "Builder"
  | "Researcher"
  | "Ambassador"
  | "Fellow";

export type Badge = {
  id: string;
  label: string;
  onChain: boolean;
  earnedAt?: string;
};

export type Passport = {
  userId: string;
  level: PassportLevel;
  points: number;
  badges: Badge[];
};
