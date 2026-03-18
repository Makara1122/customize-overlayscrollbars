export type Value = {
  value: string;
};

export type OptValue = {
  label: string;
  values: Value[];
};

export type SelectData = {
  selectName: string;
  htmlFor: string;
  name: string;
  id: string;
  optValue: OptValue[];
};

export const selectData: SelectData[] = [
  {
    htmlFor: "country",
    id: "country",
    optValue: [
      { label: "EUROPE", values: [{ value: "USA" }, { value: "ENGLISH" }] },
      { label: "Asia", values: [{ value: "Cambodia" }, { value: "Thai" }] },
    ],
    name: "country",
    selectName: "Select Country",
  },
];
