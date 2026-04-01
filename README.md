The basic CRUD operations (Create, Retrieve, Update, Delete) for managing caregivers.

Create a caregiver
Retrieve all caregivers
Filter caregivers by role and location
Retrieve a single caregiver by ID
Update caregiver details
Delete a caregiver

Tech Stack
Node.js
Express.js

///////////////////
The Structure
{
id: 1,
name: "Amina",
role: "nurse",
location: "Lagos"
}



////////////////////
Create Caregiver
POST /caregivers



////////////////////
Get All Caregivers
GET /caregivers



////////////////////
Get by role and location
GET /caregivers?role=nanny&location=lagos



////////////////////
Get by ID
GET /caregivers/:id



////////////////////
Update Caregiver
PUT /caregivers/:id
Body:
{
"role": "elderly care"
}



////////////////////
Delete Caregiver
DELETE /caregivers/:id



////////////////////
I tested each of the CRUD operations with Postman to make sure they are all working



///////////////////
To run
npm run dev