class classsA
{
    email?: string
    name:string

    constructor(name:string,email:string)
    {
        this.name=name
        this.email=email
    }

    display()
    {
        console.log("My name is"+this.name)
        console.log("My email is"+this.email)
    }
}
let cls=new classsA("mera","mera@gmail.com")
cls.display()