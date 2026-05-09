export type RelationType = "MOTHER" | "FATHER" | "GUARDIAN";

export type GenderType = "MALE" | "FEMALE";

export interface ParentInfo {
  name: string;
  relation: RelationType;
  birthDate: string;
  district: string;
  phone: string;
}

export interface ChildInfo {
  name: string;
  gender: GenderType;
  birthDate: string;
  specialNote: string;
}

export interface OnboardingRequest {
  parentInfo: ParentInfo;
  children: ChildInfo[];
}
