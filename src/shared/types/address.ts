export type ZipAddress = {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
};

export type Address = ZipAddress & {
  zip: string;
  number: string;
  complement: string;
};
