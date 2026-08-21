let str:string="testaccount"

console.log(str.replaceAll("t","3"))


let newstr:string="This is the end"

for(let s of newstr.split(" "))
{
    console.log(s)
    if(s.includes("is"))
    {
        console.log("is Present")
        break
    }
}