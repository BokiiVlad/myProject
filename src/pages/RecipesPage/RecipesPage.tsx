// import ContactForm from "../../components/ContactForm/ContactForm.jsx";
// import SearchBox from "../../components/SearchBox/SearchBox.jsx";
// import ContactList from "../../components/ContactList/ContactList.jsx";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchContacts } from "../../redux/contacts/operations";
// import {
//   selectContacts,
//   selectError,
//   selectLoading,
// } from "../../redux/contacts/selectors.js";
import css from "./RecipesPage.module.css";

function RecipesPage() {
  // const dispatch = useDispatch();
  // const isLoading = useSelector(selectLoading);
  // const error = useSelector(selectError);
  // const contacts = useSelector(selectContacts);

  // useEffect(() => {
  //   dispatch(fetchContacts());
  // }, [dispatch]);

  return (
    <div>
      <h1>Recipes</h1>
      <div className={css.formWrapper}>
        <div>
          {/* {isLoading && <p className={css.loadingText}>Loading...</p>}
          {error && <>An error occurred...</>} */}
          {/* {<ContactList />} */}
        </div>
      </div>
    </div>
  );
}

export default RecipesPage;
