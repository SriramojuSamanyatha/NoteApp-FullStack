# Title

   User Management Dashboard

## Objective
Develop a simple web application where users can view, add, edit, and delete user details from a mock backend API.

## Tech Stack

    Technologies:
          React JS- for the form (frontend)(React ,tailwindcss Git and Github For Hosting the repositary.)
          Node.js(Express) - for a backend API

## Requirements
User Interface:
Display a list of users with details such as ID, First Name, Last Name, Email, and Department.
Provide buttons or links to "Add", "Edit", and "Delete" users.
A form to input a new user's details or edit an existing user's details.
Add pagination options to the page with 10, 25, 50, and 100 limits. Alternatively, you can implement infinite scrolling. 
Add a filter popup allowing users to filter by first name, last name, email, and department.
Implement search and sort
Make the interface responsive.
Backend Interaction:
Use JSONPlaceholder, a free online REST API that you can use for demonstration and test purposes.
Specifically, use the '/users' endpoint to fetch and manipulate user data.
Functionality:
View: Display all users by fetching data from the '/users' endpoint.
Add: Allow adding a new user by posting to the '/users' endpoint. (Note: JSONPlaceholder won't actually add the user, but will simulate a successful response.)
Edit: Allow editing of an existing user. This should involve fetching the current data for a user, allowing for edits, and then putting the updated data back via the API.
Delete: Allow users to be deleted, by sending a delete request to the API.
Error Handling & Validations:
Handle scenarios where the API request might fail - show an error message to the user in such cases.
Add client-side validation for the user input form.

#### Must Have

    Name and email are department required fields. 
    Email is in a valid format. 


### Setup Instruction
frontend:
   Download dependencies by running npm install
   Start up the app using npm run dev
backend:
    Download dependencies by running npm install 
    Start up the server using node server.js
    
### Submission Instructions
   GitHub Repository: 
Create a public GitHub repo containing: 
○ Frontend (React or HTML/JS). 
○ Backend (Python or Node.js). 
○ n8n workflow integration. 
○ Clear README with setup instructions. 
2. Hosting: 
○ Deploy the frontend on Vercel or Netlify. 
○ Deploy the backend on Heroku or Render. 
○ Optionally, host the n8n workflow on n8n Cloud or locally.

## Resources
Font-families:oblique,
colors:aliceblue,#1d976c,#219a6f, #55cba1,  #6697ff

### Design files

    Extra Small (Size < 576px), Small (Size >= 576px), Medium (Size >= 768px)
    Large (Size >= 992px) and Extra Large (Size >= 1200px)

### APIs

    .Createa a new kaed
    .Parameters:
       -> name (string): name 
       -> email (string):email
       -> department (string):department
      
    .Response: JSON object with updated lead



