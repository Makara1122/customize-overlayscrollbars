import React from 'react'

type Input = {
    type: string;
    placeholder: string;
    name: string;
    id: string;
    minLength: number;
    maxLength: number;
}

export default function InputForm({ type, placeholder, name, id, minLength, maxLength }: Input) {
  return (
    <div>
        <input type={`${type}`}
               placeholder={`${placeholder}`}
               name={`${name}`}
               id={`${name}`}
               minLength={minLength}
               maxLength={maxLength}
               style={{
                margin: "0.4rem 0", 
                border: "1px solid #000000",
                borderRadius: "4px",
                borderColor: "#080807",
                paddingLeft: "4px",
               }}
        />
    </div>
  )
}
