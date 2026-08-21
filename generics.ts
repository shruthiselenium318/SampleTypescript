function something<T>(value:T)
{
    console.log(value)
    return value
}

something<string>("Sara")

interface User<T>
{
    "id":number,
    "userDetails":T
}

const getinterface:User<{"name":string,"age":number}>=
{
    "id": 123,
    "userDetails":
    {
        "name":"Sara",
        "age":25
    }
}

interface Employee{
    "emp_id":number,
    "empname":string,
    "empage":number
}

const emp1:Employee={
    "emp_id":2197663,
    "empname":"Shruthi",
    "empage": 36
    
}

console.log(emp1)