//command to create database

//use dbname
//use flipkart

//command to create collection

//db.createcollection('mobiles')
//db.vegetables.insertOne({name:'carrot})


//command to insert data
//collection name-cn
// db.cn.insertOne({name:'realme'})
// db.mobiles.insertOne({name:'oppo'})

// db.mobiles.insertMany([{name:'realme'},{name:'iphone'},{name:'oppo'}])


//command to read data

// db.mobiles.findOne({name:'realme'})
// db.mobiles.find({name:'realme'})


//capped collection
// db.createCollection('capped',{capped:true,max:5,size:10000})
// db.capped.insertMany([{name:'realme'},{name:'iphone'},{name:'oppo'},{name:'nokia'}])

//command to rename collaction

// db.mobiles.renameCollection('phones')


//command to delete the collection
// db.vegetables.drop()

//command to delete the database
// db.dropDatabase() or db.deopDatabase('dbname')
