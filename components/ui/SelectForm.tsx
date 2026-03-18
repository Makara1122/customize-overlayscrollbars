import { SelectData } from '@/lib/SelectData'
import React from 'react'

export default function SelectForm({ htmlFor, selectName, name, id, optValue }: SelectData) {
  return (
    <div>
        <label htmlFor={`${ htmlFor}`} style={{display: "inline"}}>{ selectName}</label>

            <select name={`${ name}`} id={`${ id}`}>
              {
                optValue.map((item) => (
                    <optgroup label={`${ item.label}`}>
                {
                   item.values.map((item) => (
                    <option value={`${ item.value }`}>{`${ item.value }`}</option>
                  ))
                }
              </optgroup>
                ))
              }
            </select>
    </div>
  )
}
