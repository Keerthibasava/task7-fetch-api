async function loadUsers(){

const container = document.getElementById("userContainer");
container.innerHTML = "Loading users...";

try{

const response = await fetch("https://jsonplaceholder.typicode.com/users");

const users = await response.json();

container.innerHTML = "";

users.forEach(user => {

const card = document.createElement("div");
card.className = "card";

card.innerHTML = `
<h3>${user.name}</h3>
<p><strong>Email:</strong> ${user.email}</p>
<p><strong>City:</strong> ${user.address.city}</p>
`;

container.appendChild(card);

});

}

catch(error){

container.innerHTML = "Error loading data. Please check your internet connection.";

console.error(error);

}

}

loadUsers();