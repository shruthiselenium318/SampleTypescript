class BasePage
{
    navigate():void
    {
        console.log("base page")
    }
}

class ChildPage extends BasePage
{
    override navigate():string
    {
        return "Login Page"
    }
}

const cp=new ChildPage()
let str=cp.navigate()
console.log(str)