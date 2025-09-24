function AddressBook() {
  this.contacts = {};
  this.userId = 0
}

AddressBook.prototype.ContactId = function () {
  return this.userId += 1
}

AddressBook.prototype.addContact = function (contact) {
  contact.id = this.ContactId();
  this.contacts[this.id] = contact;
}

function Contact(firstName, lastName, phoneNumber) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.phoneNumber = phoneNumber;
}

Contact.prototype.fullname = function () {
  return this.firstName + ' ' + this.lastName
}

const addressBook = new AddressBook()

let firstcontact = new Contact('jide', 'bimpe', '0912342231')
let samecontact = new Contact('jide', 'jackson', '08899909888')
let secondcontact = new Contact('david', 'bimpe', '09899192')

addressBook.addContact(firstcontact)
addressBook.addContact(secondcontact)
addressBook.addContact(samecontact)

console.log(addressBook)