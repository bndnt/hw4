import css from "./SearchBar.module.css";
const SearchBar = ({ onSubmit, notify }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const searchValue = e.target.elements.searchValue.value;
    onSubmit(searchValue);
    // console.log(searchValue);
    form.reset();
  };
  return (
    <header>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search images and photos"
          name="searchValue"
        />
        <button onClick={notify} type="submit">
          Search
        </button>
      </form>
    </header>
  );
};

export default SearchBar;
