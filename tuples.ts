let children:["name":string,"age":number,"class":string]=
[
    "name":"manasvitha",
    "age":8,
    "class":"second grade"
]

children={
    "name":"agnav",
    "age":7,
    "class":"first grade"
}

function assignchildren(name:string,age:number,iclass:string):[string,number,string]
{
    return [name,age,iclass]
}

children=assignchildren("pushpa",4,"grade one")
console.log(children)