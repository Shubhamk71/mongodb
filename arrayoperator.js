//Array query opeartor

//$all:
//$elemMatch:
//$size;

//waqtd documents who are having web,java skills
    // db.emp.find({skills:{$all:['web','java']}})

    // //waqtd documents whoa re having web and java skills
    // db.emp.find({scores:{$elemMatch:{marks:190,grade:'A'}}})

    // //$size;

    // //waqtd employee details who have already 5 skills
    // db.emp.find(({skills:{$size:5}}))

    // waqtd names of emp whose max sal is more than 2k in each job

    db.emp.aggregate([{
        $group:{
            _id:'$job',
            max_sal:{$max:'$sal'},
            ename:{$push:'$ename'}
        }
    },
    {
        $match:{
            max_sal:{$gt:2000}
        }
    }
])
    
