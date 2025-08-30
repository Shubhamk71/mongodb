//data modelling

//one to many by using embedded data model

db.student.insertOne({
    name:'dinga_raj',
    age:24,
    phno:9376352728,
    gender:'male',
    bank_details:[
        {
            bank_name:'sbi',
            acc_no:24354675832,
            type:'savings'
        },
       {
            bank_name:'union',
            acc_no:24354235457334,
            type:'salary'
        },
        {
            bank_name:'sbi',
            acc_no:242455662232,
            type:'current'
        },
    ]
})

//one to many by refrence model

db.student.insertOne({
    name:'dinga raj',
    age:24,
    phno:985637282,
    gender:'male'
})

db.bank.insertMany([
    {
        bank_name:'sbi',
        acc_no:73854762355,
        type:'savings'
    },
    {
        bank_name:'union',
        acc_no:855744627746,
        type:'salary'
    },
    {
        bank_name:'idfc',
        acc_no:8457566336,
        type:'current'
    },
])


db.student.updateMany({age:24},{$set:{bank_details:[ObjectId('687f2d909c93c0b96a718dc5'), ObjectId('687f2d909c93c0b96a718dc6'),ObjectId('687f2d909c93c0b96a718dc7')]}})

db.student.aggregate([{
    $lookup:{
        from:"bank",
        localField:"bank_details",
        foreignField:"_id",
        as:"bank_details"
    }
}])

//many to many by using refrence data model

db.authors.insertMany([{
    name:"lucky",
    age:20
},
{
    name:"shubham",
    age:21
},
{
    name:"aditya",
    age:22
},
{
    name:"piyush",
    age:"24"
}
])




db.authors.updateMany({name:'piyush'},
    {$set:{books_written:[ObjectId]}}
)