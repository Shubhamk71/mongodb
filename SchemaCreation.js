//schema creation
db.createCollection('Trainer', {
   validator: {
      $jsonSchema: {
         bsonType: 'object',
         required: ['name', 'phone', 'email', 'password'],
         properties: {
            name: {
               bsonType: 'string',
               description: 'name must be a string and is required'
            },
            phone: {
               bsonType: 'number', // Use long for large numbers instead of int
               description: 'phone must be a number and is required'
            },
            email: {
               bsonType: 'string',
               // Added pattern for valid email
               description: 'email must be a valid email address and is required'
            },
            password: {
               bsonType: 'string',
               description: 'password must be a string and is required'
            }
         }
      }
   }
})

db.Trainer.insertMany([{
    name:"shubham",
    phone:9006081645,
    email:"shubhamsingh68880@gmail.com",
    password:"Shubham@123"
},{
    name:"raj ",
    phone:9006081645,
    email:"shubhamsingh68880@gmail.com",
    password:"Shubham@123"
}])


//schema 2nd cretion
db.createCollection('Tarainer1',{
    validator :{
        $jsonSchema:{
            bsonType: 'object',
         required: ['name', 'phone', 'email', 'password','skills', 'address'],
        },
        properties:{
            name: {
               bsonType: 'string',
               description: 'name must be a string and is required'
            },
            phone: {
               bsonType: 'number', // Use long for large numbers instead of int
               description: 'phone must be a number and is required'
            },
            email: {
               bsonType: 'string',
               // Added pattern for valid email
               description: 'email must be a valid email address and is required'
            },
            password: {
               bsonType: 'string',
               description: 'password must be a string and is required'
            },
            skills:{
                 bsonType: 'array',
                 description:'array accepts only strings'
            },
            address:{
                bsonType:'object',
                required:['state','city','pincode'],
                properties:{
                    state:{
                        bsonType: 'string',
                        description: 'string accepts string datatype'
                    },
                    city:{
                        bsonType: 'string',
                        description: 'string accepts string datatype'
                    },
                      pincode:{
                        bsonType: 'number',
                        description: 'city accepts number datatype'
                    }
                }
            }
        }
    }
})

//insert karne ke liye data
db.Trainer1.insertOne({
    name:"mayank",
    phone:9006081645,
    email:"shubhkr.singh2001@gmail.com",
    password:"shubham",
    skills:["react","node","express"],
    address:{
        state:
            "bihar"
        ,
    city:
"patna"
    ,
    pincode:
        801505
    
}
})