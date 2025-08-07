import "./Phonebook.css";

function PhonebookList({users, onEdit, onDelete}) {
    if (users.length === 0) {
        return <p className="empty-list">No contact</p>;
    }

    let items = [];
    for (let i = 0; i < users.length; i++) {
        let u = users[i];
        items.push(
            <div key={i} className="contact-card">
                <p><strong>{u.firstName} {u.lastName}</strong></p>
                <p>{u.email}</p>
                <p>{u.phone}</p>
                <button onClick={() => onEdit(i)} className="btn">Edit</button>
                <button onClick={() => onDelete(i)} className="btn delete-btn">Delete</button>
            </div>
        );
    }

    return (
        <div className="list-container">
            <h3 className="list-title">Contact list:</h3>
            {items}
        </div>
    );
}

export default PhonebookList;
