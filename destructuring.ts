const user=
{
    namer:"shruthi",
    age: 25,
    type:"outdoor"
};

const {namer,age}=user

console.log(namer)
console.log(age)

let arr1=[1,2,3]
let arr2=[4,5,6]

let arr3=[...arr1,...arr2]
console.log(arr3)

const newuser=
{
    age:31,
    city:"bangalore"
}

const newestuser={...user,...newuser}

console.log(newestuser)
