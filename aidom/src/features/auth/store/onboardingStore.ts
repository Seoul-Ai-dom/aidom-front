import { create } from "zustand";

type Gender = "MALE" | "FEMALE";
type Relation = "MOTHER" | "FATHER";

interface OnboardingState {
  parentName: string;
  parentBirth: string;
  relation: Relation;
  district: string;
  phone: string;

  childName: string;
  childBirth: string;
  gender: Gender;
  specialNote: string;

  setField: (key: string, value: string) => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  parentName: "",
  parentBirth: "",
  relation: "MOTHER",
  district: "강남구",
  phone: "",

  childName: "",
  childBirth: "",
  gender: "MALE",
  specialNote: "",

  setField: (key, value) =>
    set((state) => ({
      ...state,
      [key]: value,
    })),
}));
