// this is model mean Schema,this is just an architecture
//user pohancha ga controller ka pas or controller sa routes pr index ma abhi in tinon ma sa koi bhi nhi pohanch raha
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  firstName: {
    type: String,
    required: [true,"please fill first name"],
    minLength: [3,"first name must be at least 3 characters"],
    maxLength: [15,"first name must be at most 15 characters"]
  },
  lastName: {
    type: String,
    required: [true,"please fill last name"],
    minLength: [3,"last name must be at least 3 characters"],
    maxLength: [20,"last name must be at most 20 characters"]
  },
  email: {
    type: String,
    required: [true,"please fill email"],
    unique :[true,"email already exists , please use another email"],
  },
  password:{
    type: String,
    required: [true,"please fill password"],
    minLength: [8,"password must be at least 8 characters"]
  }
});



// user is the model of userSchema and it will be used to create and manage user documents in the MongoDB database. The model provides an interface for interacting with the database, allowing you to perform operations such as creating, reading, updating, and deleting user records.
const User = mongoose.model('user', userSchema);
module.exports = User;

//agar user ka sath kam karna ha to pehla  model phir us ka view phir controller
//agar product ka sath kamkarna ha to pehla model phir us ka view phir controller
//mvc : model view/routes  controller
//model : model is the representation of data and business logic of the application. It defines the structure of the data and how it will be stored in the database. In this case, the User model represents the user data and defines the schema for storing user information in the MongoDB database.
//routes : routes are the endpoints of the application that handle incoming requests and send responses back to the client. They define the URL patterns and HTTP methods that the application will respond to. In this case, the routes will handle requests related to user operations such as registration, login, and profile management.
//controllers : controllers are the functions that handle the logic for processing incoming requests and generating responses. They act as intermediaries between the routes and the models, performing operations such as data validation, authentication, and database queries. In this case, the controllers will handle the logic for user-related operations such as creating a new user, authenticating a user, and retrieving user information.