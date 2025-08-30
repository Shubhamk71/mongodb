//$pull
db.emp.updateMany({ename:'smith'},{$pull:{skills:'html'}})

db.emp.updateMany({ename:'smith'},{$pull:{skills:['php','css','js']}})

//$pullAll

db.emp.updateMany({ename:'smith'},{$pullAll:{skills:['css','javascript']}})

db.emp.updateMany({ename:'smith'},{$pullAll:{skills:[['php','css','javascript']]}})


//$pop
db.emp.updateMany({ename:'allen'},{$pop:{skills:1}})

//MONGODB CURSOR
//count
//limit
//sort
//skip
//forEach

db.emp.find()
db.emp.find().count()
db.emp.find().limit(3)
db.emp.find().skip(3)
db.emp.find().sort({sal:1/-1})
db.emp.find().sort({sal:1}).skip(2).limit(3)

