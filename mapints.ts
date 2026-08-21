let mp=new Map<string,number>();

mp.set("amy",1)
mp.set("bamy",2)
mp.set("camy",3)
mp.set("damy",4)
mp.set("famy",5)

for(let [k,v] of mp.entries())
{
    if(v%2==0)
    {
        console.log(k)
    }
}

mp.values().filter(x=>x%2==0).forEach(x=>console.log(x))