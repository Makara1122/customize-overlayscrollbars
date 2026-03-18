export type Input = {
    type: string;
    placeholder: string;
    name: string;
    id: string;
    minLength: number;
    maxLength: number;
}

const InputData: Input[] = [
    { type:"text", placeholder:"username", name:"name", id:"name", minLength: 5, maxLength: 15 },
    { type:"password", placeholder:"password", name:"password", id:"password", minLength: 5, maxLength: 15 },
    { type:"tel", placeholder:"phone", name:"phone", id:"phone", minLength: 9, maxLength: 10 },
    { type:"number", placeholder:"price", name:"price", id:"price", minLength: 0, maxLength: 100 },
]

export default InputData;