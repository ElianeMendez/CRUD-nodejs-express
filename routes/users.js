const express = require('express');
const router = express.Router();


let users = [
    {
        firstName: "John",
        lastName: "wick",
        email:"johnwick@gamil.com",
        DOB:"22-01-1990",
    },
    {
        firstName: "John",
        lastName: "smith",
        email:"johnsmith@gamil.com",
        DOB:"21-07-1983",
    },
    {
        firstName: "Joyal",
        lastName: "white",
        email:"joyalwhite@gamil.com",
        DOB:"21-03-1989",
    },
];

// GET request: Retrieve all users
router.get("/",(req,res)=>{
  // Copy the code here
  res.send(JSON.stringify({users}, null, 4));
});

// GET by specific ID request: Retrieve a single user with email ID
router.get("/:email",(req,res)=>{
  // Copy the code here
  const email = req.params.email;
  let filter_users = users.filter((user) => user.email === email);
  res.send(filter_users);//This line is to be replaced with actual return value
});

router.get("/lastName/:lastName", (req, res) => {
    // Extract the lastName parameter from the request URL
    const lastName = req.params.lastName;
    // Filter the users array to find users whose lastName matches the extracted lastName parameter
    let filtered_lastname = users.filter((user) => user.lastName === lastName);
    // Send the filtered_lastname array as the response to the client
    res.send(filtered_lastname);
});

// Function to convert a date string in the format "dd-mm-yyyy" to a Date object
function getDateFromString(strDate) {
    let [dd, mm, yyyy] = strDate.split('-');
    return new Date(yyyy + "/" + mm + "/" + dd);
}

// Define a route handler for GET requests to the "/sort" endpoint
router.get("/sort", (req, res) => {
    // Sort the users array by DOB in ascending order
    let sorted_users = users.sort(function(a, b) {
        let d1 = getDateFromString(a.DOB);
        let d2 = getDateFromString(b.DOB);
        return d1 - d2;
    });
    // Send the sorted_users array as the response to the client
    res.send(sorted_users);
});

// POST request: Create a new user
router.post("/",(req,res)=>{
  // Copy the code here
  users.push(
    {
        "firstName":"Jon",
        "lastName":"Lovato",
        "email":"jonlovato@theworld.com",
        "DOB":"10/10/1995"
    }
  );
  res.send("The user " + req.query.firstName + " has been added!");//This line is to be replaced with actual return value
});


// PUT request: Update the details of a user by email ID
router.put("/:email", (req, res) => {
  // Extract email parameter and find users with matching email
  const email= req.params.email;
  let filter_users = users.filter((user) => user.email === email);

  if(filter_users.length > 0){
    // Select the first matching user and update attributes if provided
    let filter_users = filter_users[0];
    // Extract and update DOB if provided

    let DOB = req.query.DOB;    
        if (DOB) {
            filter_users.DOB = DOB;
        }
    /*
    Include similar code here for updating other attributes as needed
    */

    //Extract and update firstName if provided
    let firstName = req.query.firstName;
    if(firstName){
        filter_users.firstName = firstName;
    }

    //Extract and update lastName if provided
    let lastName = req.query.lastName;
    if(lastName){
        filter_users.lastName = lastName;
    }
    
    // Replace old user entry with updated user
    users = users.filter((user) => user.email != email);
    users.push(filter_users);

    // Send success message indicating the user has been updated
    res.send(`User with the email ${email} updated.`);
    } else {
        // Send error message if no user found
        res.send("Unable to find user!");
    }
});


// DELETE request: Delete a user by email ID
router.delete("/:email", (req, res) => {
  // Copy the code here
  const email = req.params.email;

  users = users.filter((user) => user.email != email);

  res.send(`User with the email ${email} deleted.`);//This line is to be replaced with actual return value
});

module.exports=router;
