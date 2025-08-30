// data modelling

// relationships

//one to one by using embedding data model
db.user.insertOne({
    name:'shubh',
    age:23,
    phno:9006081645,
    gender:'male',
    pan:'JYRPK3757G',
    Aadhar:428585010344,
    insta_id:'shubham.singh71',
    email:'shubhamsingh68880@gmail.com',
    password:'hjdgfjggi3khg2421'

})

//one to one by using refrence data model

db.user.insertOne({
    name:'shubh',
    age:26,
    phno:9006081645,
    gender:'male',
})

db.user.insertOne({
  pan:'JYRPK3757G',
    Aadhar:428585010344,
    insta_id:'shubham.singh71',
    email:'shubhamsingh68880@gmail.com',
    password:'hjdgfjggi3khg2421'
})
db.user.updateMany({age:26},{$set:{person_details:  ObjectId('687ddcda75ab4a3a4d718dcc')}})

db.user.aggregate({
    $lookup:{
        from:"user",
        localField:"person_details",
        foreignField:"_id",
        as:"person"
    }
})
