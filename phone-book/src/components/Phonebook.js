import { useState } from "react";
import PhonebookForm from "./PhonebookForm";
import PhonebookList from "./PhonebookList";
import PhonebookSearch from "./PhonebookSearch";

function Phonebook() {
    const [currentUser, setCurrentUser] = useState(null);
    const [allUsers, setAllUsers] = useState([]);
    const [searchInput, setSearchInput] = useState(""); 
    const [filteredUsers, setFilteredUsers] = useState([]); 

    function handleSend(data) {
        if (currentUser !== null) {
            let temp = [];
            for (let i = 0; i < allUsers.length; i++) {
                if (i === currentUser) {
                    temp.push(data);
                } 
                else {
                    temp.push(allUsers[i]);
                }
            }
            setAllUsers(temp);
            setFilteredUsers(temp);
            setCurrentUser(null);
        } 
        else {
            let temp = [];
            for (let i = 0; i < allUsers.length; i++) {
                temp.push(allUsers[i]);
            }
            temp.push(data);
            setAllUsers(temp);
            setFilteredUsers(temp);
        }
    }

    function handleEdit(index) {
        setCurrentUser(index);
    }

    function handleDelete(index) {
        let temp = [];
        for (let i = 0; i < allUsers.length; i++) {
            if (i !== index) {
                temp.push(allUsers[i]);
            }
        }
        setAllUsers(temp);
        setFilteredUsers(temp);
        if (index === currentUser) {
            setCurrentUser(null);
        }
    }

    function handleSearch() {
        let results = [];
        for (let i = 0; i < allUsers.length; i++) {
            if (allUsers[i].lastName.toLowerCase().includes(searchInput.toLowerCase())) {
                results.push(allUsers[i]);
            }
        }
        setFilteredUsers(results);
    }

    return (
    <>
        <h2>Phonebook</h2>
        <PhonebookSearch searchInput={searchInput} setSearchInput={setSearchInput} onSearch={handleSearch}/>
        <PhonebookForm onSend={handleSend} editData={currentUser !== null ? allUsers[currentUser] : null}/>
        <PhonebookList users={filteredUsers} onEdit={handleEdit} onDelete={handleDelete}/>
    </>
    );
}

export default Phonebook;
