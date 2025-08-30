//operators
// there are 8 operators in mongodb
//    =  $eq
//    != $ne
//    >  $gt
//    <  $lt
//    >=  $gte
//    <=  $lte
//        $in
//        $nin


//$eq
//waqtd emp details who are earning 3000

db.emp.find({sal:3000})   //only in equal u can use directly 
db.emp.find({sal:{$eq:3000}})


//waqtd emp details who are not earning 3000
db.emp.find({sal:{$ne:3000}})

//waqtd emp details who are earning greater than 2000

db.emp.find({sal:{$gt:2000}})

//waqtd emp details who is earning salary greatwer or equal to 2000
db.emp.find({sal:{$gte:2000}})

//waqtd emp details who earning less than 4000
db.emp.find({sal:{$lte:4000}})

//waqtd details of emp who are earning 2000 or 3000
db.emp.find({sal:{$in:[2000,3000]}})


// Find documents where sal is less than or equal to 2500.
db.emp.find({sal:{$lte:2500}})

// Find documents where sal is in the array 20, 25, 30.
db.emp.find({sal:{$in:[20,25,30]}})

// Find documents where age is equal to 30.
db.emp.find({age:{$eq:30}})

// Find documents where age is greater than 25.
db.emp.find({age:{$gt:25}})

// Find documents where status is equal to "active".
db.emp.find({status:{$eq:"active"}})

// Find documents where skill is "java".
db.emp.find({skill:{$eq:"java"}})

// Find documents where age is greater than or equal to 18.
db.emp.find({age:{$gte:18}})

// Find documents where age is not in 20, 25, 30.
db.emp.find({age:{$nin:[20,25,30]}})

// Find documents where age is greater than 18.
db.emp.find({age:{$gt:18}})

// Find documents where status is equal to "active".
db.emp.find({status:{$eq:"active"}})

// Find documents where score is greater than or equal to 50.


// Find documents where price is less than 40.
db.emp.find({price:{$lt:40}})
// Find documents where tags contains either "mongodb" or "database".

// Find documents where name is not equal to "John".
db.emp.find({ename:{$ne:'john'}})

// Find documents where status is not in the array ["inactive", "banned"].

// Find documents where price is less than or equal to 500.
db.emp.find({price:{$lte:500}})
// Find documents where age is equal to 40.

// Find documents where name is in the array ["Alice", "Bob", "Charlie"].
db.emp.find({ename:{$in:['alice','bob','charlie']}})
// Find documents where age is less than 22.
db.emp.find({age:{$gt:22}})

// Find documents where status is not equal to "suspended".


//logical operators

// Write a query to display where ename is smith and sal is 3000
db.emp.find({ $and: [ { ename: "smith" }, { sal: 3000 } ] })


// Write a query to display where ename is not smith and sal is not 3000
db.emp.find({$and:[{ename:{$ne:'smith'}},{sal:{$ne:3000}}]})

// Write a query to display where ename is not smith
 db.emp.find({ename:{$ne:3000}})


// WAQTD get employees who are not in department 10 or department 20

db.emp.find({
  deptno: { $nin: [10, 20] }
})


// WAQTD return employees who are hired after 1981-01-01 and report to manager 7698
db.emp.find({$and:[{hiredate:{$gt:new Date('1981-01-01')}},{mgr:7698}]})

// WAQTD list employees who have salary greater than 1500 and no commission
db.emp.find({$and:[{sal:{$gt:1500}},{comm:[null,0]}]})

// WAQTD find employees who are not hired after 1985
db.emp.find({hiredate:{$lte:'1985-01-01'}})

// WAQTD get employees who have the job 'salesman'
db.emp.find({job:{$eq:'salesman'}})

// WAQTD return employees who are clerks and not salesmen
db.emp.find({ename:{$eq:'clerks'}})
// WAQTD find employees who are either named 'james' or 'miller'
db.emp.find({$or:[{ename:{$eq:'james'}},{ename:{$eq:'miller'}}]})
db.emp.find({$or:[{ename:{$in:['james','miller']}}]})

// WAQTD find employees who do not work in department 30
db.emp.find({ename:{deptno:{$ne:30}}})  //***** */

// WAQTD get employees who have either a salary greater than 2000 nor a commission

db.emp.find({$nor:[{sal:{$gt:2000}},{comm:[null,0]}]})
// WAQTD retrieve employees who are salesmen and have commission greater than 400
db.emp.find({$and:[{job:'salesman'},{comm:{$gt:400}}]})

// WAQTD list employees who have a commission or work in department 20
db.emp.find({$or:[{comm:{$gt:0}},{deptno:20}]})

// WAQTD list employees whose salary is not greater than 1000
db.emp.find({sal:{$lt:1000}})

// WAQTD find employees who are not 'king' nor 'ford'
db.emp.find({$nor:['king','ford']})
db.emp.find({
  $nor: [
    { ename: "king" },
    { ename: "ford" }
  ]
})
db.emp.find({
  ename: { $nin: ["king", "ford"] }
})


// WAQTD show employees who are either clerks or analysts

db.emp.find({$or:[{ename:'clerk'},{ename:'analyst'}]})

// WAQTD find employees who are managers and belong to department 30

db.emp.find({$and:[{job:'manager'},{deptno:30}]})
// WAQTD find employees who are either named 'james' or 'miller'
db.emp.find({$or:[{ename:{$in:['james','miller']}}]})
// WAQTD get employees who have a commission value
db.emp.find({comm:{$gt:0}})

// WAQTD show employees who are neither managers nor analysts

// WAQTD list employees who are hired before 1981 or earn more than 3000
db.emp.find({$or:[{hiredate:{$lt:new Date('1981-01-01')}},{sal:{$gt:3000}}]})

// WAQTD list employees who are clerks and earn less than 1000


//projection operator

//waqtd emp name,sal and comm who have salaray grater than 1500 and no commision
db.emp.find({$and:[{sal:{$gt:1500}},{comm:{$in:[null,0]}}]},{ename:1,sal:1,comm:1,_id:0}) //id will show by default so to remove that use _id:0 and to show others use like example ename:1 

//Element Query operator

//$type
  
//waqtd emp name,salaary of employee whose salary is number
db.emp.find({sal:{$type:'int'}},{ename:1,sal:1,_id:0})

db.emp.find({sal:{$type:10}},{ename:1,sal:1,_id:0,comm:1})

//exists

//waqtd 
db.emp.find({sal:{$exists:true}},{ename:1,_id:0})


//questions 
// WAQTD the names and salaries of employees who earn more than 1000 but are not 'salesman'.
db.emp.find({$and:[{sal:{$gt:1000}},{job:{$ne:'salesman'}}]},{ename:1,sal:1,_id:0})

// WAQTD find the names of employees who are not analysts, managers, or clerks.
db.emp.find({$and:[{job:{$nin:['analyst','manager','clerk']}}]},{ename:1,_id:0})

// WAQTD the names of employees who either have a commission exactly equal to 0 or no commission field at all.
db.emp.find({$or:[{comm:{$eq:0}},{comm:null}]},{ename:1,_id:0})

// WAQTD the names and job titles of employees whose job is not stored as a string.
db.emp.find()

// WAQTD the names of employees who do not belong to any of the departments listed in the dept collection.
db.emp.find()

// WAQTD the names and departments of employees whose department number field is missing.
db.emp.find({deptno:null},{ename:1,_id:0,deptno:1})
db.emp.find(
  { deptno: { $exists: false } },
  { ename: 1, deptno: 1, _id: 0 }
)


// WAQTD the names and salaries of employees who earn a salary that is not between 1200 and 3000 inclusive.
db.emp.find(
{$or:[{sal:{$lt:1200}},{sal:{$gt:3000}}]},
{ename:1,_id:0,sal:1}
)

// WAQTD the names of employees who are either clerks in department 20 or analysts in department 30.
db.emp.find(
  {
    $or: [
      { job: "CLERK", deptno: 20 },
      { job: "ANALYST", deptno: 30 }
    ]
  },
  { ename: 1, _id: 0 }
)


// WAQTD the names of employees whose mgr is not equal to 7839 and are not clerks.
db.emp.find(
  {
    $and: [
      { mgr: { $ne: 7839 } },
      { job: { $ne: 'clerk' } }
    ]
  },
  {
    ename: 1,
    _id: 0
  }
)


// WAQTD the employee numbers and names of employees who are neither in department 10 nor earning less than 1500.
db.emp.find(
  {
    $and: [
      { deptno: { $ne: 10 } },
      { sal: { $gte: 1500 } }
    ]
  },
  { empno: 1, ename: 1, _id: 0 }
)


// WAQTD the names of employees who either have a comm field or whose sal is greater than 2500.
db.emp.find()

// WAQTD the names of employees who are not in the list of employee numbers [7839, 7782, 7788, 7900].
db.emp.find({empno:[{$nin:[7839,7782,7788,7900]}]},{ename:1,_id:0})
// WAQTD the names of employees whose comm field is explicitly null or absent.
db.emp.find({})

// WAQTD the names and departments of employees whose department number is either 20 or 30 but salary is not more than 1600.
db.emp.find()
// WAQTD the names and salaries of employees who either have no job field or whose job is not 'clerk', 'analyst', or 'manager'.


 //question more
// WAQTD the names and employee numbers of employees whose manager is not exist.

// WAQTD the names of employees whose hiredate exists but salary field does not exist.

// WAQTD the names and salaries of employees who are not in department 30 and do not have a commission.

// WAQTD the names of employees whose ename is stored in a type other than string.

// WAQTD the employee names who earn either exactly 1250 or less than 1000 but are not salesmen.

// WAQTD the names and commission of employees who either have no comm field or whose comm is not a number.

// WAQTD the names of employees who have both a sal greater than 2500 and a department number not equal to 10 or 30.

// WAQTD the names and salaries of employees who have either an invalid department number or a salary type that is not numeric.

// WAQTD the names of employees who are neither working under manager 7698 nor drawing a salary above 2000.

// WAQTD the names of employees who have a job value from a specific list but a sal value not in a specific list.


//$expr

//waqtd emp names, sal, and comm who are earning more commission than salary
db.emp.find({$expr:{$gt:["$comm","$sal"]}})

//waqtd emp names, sal, and comm who are earning less commision than salary

db.emp.find({$expr:{$lt:["$comm","$sal"]}},{ename:1,sal:1,comm:1,_id:0})

//regrex 
//waqtd emplyee name whose name contains char s
db.emp.find({ename:{$regex:/.*s.*/}},{ename:1,_id:0})

//waqtd employee names whose names starts with s

db.emp.find({ename:{$regex:/^s.*/}},{ename:1,_id:0})

//waqtd employee names whose name end with s

db.emp.find({ename:{$regex:/.*s$/}},{ename:1,_id:0})

//waqtd employee whose name contains 5 characters
db.emp.find({ename:{$regex:/^.....$/}},{ename:1,_id:0})
db.emp.find({ename:{$regex:/^.{5}$/}},{ename:1,_id:0})


//question

// WAQTD employees whose salary is greater than commission.
db.emp.find({$expr:{$gt:["$sal","$comm"]}})

// WAQTD employees whose job title contains the letters "man"?
db.emp.find({ename:{$regex:/.*man.*/}},{ename:1,_id:0})

// WAQTD employees whose employee number is greater than their manager’s number?
db.emp.find({$expr:{$gt:["$empno","$mgrno"]}})

// WAQTD employees whose name has exactly 6 characters?
db.emp.find({$regex:{$gt}})

// WAQTD employees whose name contains two “a”s?

// WAQTD employees whose salary is less than or equal to 1500 but greater than 1000?

// WAQTD department locations that start with “m” or “d”?

// WAQTD employees where commission is not null and is less than salary?

// WAQTD employees whose job ends with “man”?

// WAQTD employees whose commission equals 0?

// WAQTD employee details whose deptno is 30, ename starts with r, also ends with r, and last but one character is a, and also length is 6

// WAQTD employees whose name contains two consecutive ls?