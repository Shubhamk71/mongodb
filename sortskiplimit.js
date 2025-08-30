//$sort $skip $limit
// $sort $skip $limit
db.emp.aggregate([
  {
    $sort: { sal: -1 }
  },
  {
    $skip: 2
  },
  { $limit: 1 },
  {
    $project: {
      sal: 1,
      ename: 1,
      _id: 0
    }
  }
])

// WAQTD ename of highest salaried employee.
db.emp.aggregate([
  {
    $group: {
      _id: '$sal',
      ename: { $push: '$ename' }
    }
  },
  {
    $sort: { sal: -1 }
  },
  {
    $limit: 1
  }
])

// WAQTD ename, 2nd highest salary from all the employees
db.emp.aggregate([
  {
    $group:{
      _id:'$sal',
      ename:{$push:'$ename'}
    }
  },
  {
    $sort:{sal:-1}
  },
  {
    $skip:1
  },
  {
    $limit:1
  }
])

// WAQTD ename, 2nd lowest salary from all the employees
db.emp.aggregate([
  {
    $group:{
      _id:'$sal',
      ename:{$push:'$ename'}
    }
  },
  {
    $sort:{_id:1}
  },
  {
    $skip:1
  },
  {
    $limit:1
  }
])


// WAQTD ename, 2nd and 4th highest salary from all the employees
db.emp.aggregate([
  {
    $group:{
      _id:'$sal',
      ename:{$push:'$ename'}
    }
  },
  {
    $sort:{_id:-1}
  },
  {
    $facet:{
      second_highest:[
        { $skip:1 },
        { $limit:1 }
      ],
      fourth_highest:[
        { $skip:3 },
        { $limit:1 }
      ]
    }
  }
])


// WAQTD alternative documents from all the employees
db.emp.aggregate([
  {
    $facet: {
      first: [
        { $limit: 1 }
      ],
      third: [
        { $skip: 2 },
        { $limit: 1 }
      ],
      fifth: [
        { $skip: 4 },
        { $limit: 1 }
      ]
    }
  }
])

// WAQTD first five and last five documents from all the employees
db.emp.aggregate([
  {
    $facet: {
      first_five: [
        { $limit: 5 }
      ],
      last_five: [
        { $skip: 4 },
        { $limit: 1 }
      ]
    }
  }
])
