enum Sample
{
    "Admin"=1,
    "DBA"="db08",
    "Employee"="emp03"
}

function getSample(s: Sample): any{
    return s
}

console.log(getSample(Sample.DBA))