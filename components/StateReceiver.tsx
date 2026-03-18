import React from "react";
import InputForm from "./ui/InputForm";
import InputData from "@/lib/InputData";
import SelectForm from "./ui/SelectForm";
import { selectData } from "@/lib/SelectData";

type User = {
  username: string;
  department: string;
};

type GroupedData = {
  [department: string]: User[];
};

type Value = {
  value: string;
};

type SelectData = {
  selectName: string;
  htmlFor: string;
  name: string;
  id: string;
  label: string;
  values: Value[];
};

export default function StateReceiver({ user }: { user: User }) {
  const data = [
    { username: "Makara", department: "Engineering" },
    { username: "Chhun Chhim", department: "Customer Service" },
    { username: "Reak Smey", department: "Engineering" },
    { username: "Borin", department: "Customer Service2" },
    { username: "Makara", department: "Engineering1" },
    { username: "Chhun Chhim", department: "Customer Service2" },
    { username: "Reak Smey", department: "Engineering1" },
    { username: "Borin", department: "Customer Service" },
  ];

  const groupedData = data.reduce<GroupedData>((acc, item) => {
    const key = item.department;

    if (!acc[key]) {
      acc[key] = [];
    }

    acc[key].push(item);

    return acc;
  }, {});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(`User submitted ✅`);

    const formData = new FormData(e.currentTarget);
    console.log(`Here form data: ${formData}`);

    const payload = Object.fromEntries(formData.entries());
    console.log(`Here form payload: ${payload.country}`);
  };

  return (
    <main
      style={{
        width: "100%",
        height: "100%",
        margin: "auto",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#000000",
        fontFamily: "Fira san",
        fontSize: "1rem",
      }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "200px",
          height: "300px",
          border: "1px solid #0c0a09",
          padding: "5px",
          textAlign: "center",
        }}>
        <label htmlFor="name" style={{ display: "block" }}>
          User Register:
        </label>

        {InputData.map((item) => (
          <InputForm
            type={`${item.type}`}
            placeholder={`${item.placeholder}`}
            name={`${item.name}`}
            id={`${item.id}`}
            minLength={item.minLength}
            maxLength={item.maxLength}
          />
        ))}

        {/* {selectData.map((item) => (
          <SelectForm
            htmlFor={`${item.htmlFor}`}
            name={`${item.name}`}
            id={`${item.id}`}
            optValue={item.optValue}
            selectName={`${item.selectName}`}
            
          />
        ))} */}

        <button
          type="submit"
          style={{
            color: "#00c951",
            border: "1px solid #45556c",
            padding: "2px 16px",
            borderRadius: "4px",
            cursor: "pointer",
          }}>
          Submit
        </button>
      </form>
    </main>
  );
}
