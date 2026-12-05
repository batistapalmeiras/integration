export interface FamilyLinkValue {
  relativeId: string;
  relation: string;
}

export interface FamilyFormValues {
  links: FamilyLinkValue[];
  hidden: string[];
}
