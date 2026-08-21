let users:[string,string]=['amy','many']

console.log(users[0])

type user=
{
    "username":"fanny",
    "password":"12344"
}

type newint=
{
    "length":number,
    "breadth":number,
    "height"?:number
}

function areaofRectangle(var1:newint):number
{
    return var1.length*var1.breadth
}
function areaofCuboid(var2:newint):number
{
    return var2.length*var2.breadth*var2.height!
}
let lenbred:newint=
{
    "length":25,
    "breadth":25
}

let lenbredheight:newint=
{
    "length":25,
    "breadth":25,
    "height":10
}
console.log(areaofRectangle(lenbred))
console.log(areaofCuboid(lenbredheight))