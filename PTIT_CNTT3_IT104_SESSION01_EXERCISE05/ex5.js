let phoneBook = {};

function addContact(name, phone, email) {
    phoneBook[name] = {
        phone: phone,
        email: email
    };

}

function displayContacts() {
    for (let name in phoneBook) {
        console.log(`${name}: Phone - ${phoneBook[name].phone}, Email - ${phoneBook[name].email}`);
    }
}

addContact("An", "0123456789", "asfsdhf@gmail.com");
addContact("Bình", "0987654321", "giuhduifh@gmail.com");
displayContacts(); 