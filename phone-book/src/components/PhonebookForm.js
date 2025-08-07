import { useState } from "react";
import "./Phonebook.css";

function PhonebookForm({onSend, editData}) {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    if (editData && firstName === "" && lastName === "" && email === "" && phone === "") {
        setFirstName(editData.firstName);
        setLastName(editData.lastName);
        setEmail(editData.email);
        setPhone(editData.phone);
    }

    function handleSubmit(e) {
        e.preventDefault();
        let data = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone
        };
        onSend(data);
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
    }

    return (
        <form onSubmit={handleSubmit} className="form-container">
            <h3 className="form-title">Add contact:</h3>
            <div className="form-group">
                <label>First name:</label>
                <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} required />
            </div>
            <div className="form-group">
                <label>Last name:</label>
                <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} required />
            </div>
            <div className="form-group">
                <label>Email:</label>
                <input type="text" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
                <label>Phone:</label>
                <input type="text" value={phone} onChange={e => setPhone(e.target.value)} required />
            </div>
            <button type="submit" className="btn">Save</button>
        </form>
    );
}

export default PhonebookForm;
