import React from 'react'

type Son = {
    name: string;
    age: number;
}

export default function ChilComponent({name, age}: Son) {
  return (
    <div>
        <h1 style={{ color: "green"}} >ChilComponent</h1>
        <p>this is child component and it receives {name} its age {age}</p>
    </div>
  )
}
