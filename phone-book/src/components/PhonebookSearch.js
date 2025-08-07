import "./Phonebook.css";

function PhonebookSearch({ searchInput, setSearchInput, onSearch }) {
    return (
        <div className="search-container">
            <h3 className="search-title">Contact search:</h3>
            <label>Enter contact last name:</label>
            <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="search-input"
            />
            <button onClick={onSearch} className="btn">Search</button>
        </div>
    );
}

export default PhonebookSearch;
