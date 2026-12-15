export const initialState = {
  contacts: [],
  loading: false,
  fetchError: null,
  mutationError: null,
};
export function contactsReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        fetchError: null,
      };
    case "FETCH_SUCCESS":
      return {
        ...state,
        contacts: action.payload,
        loading: false,
        fetchError: null,
      };
    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        fetchError: action.payload,
      };
    case "MUTATION_ERROR":
      return {
        ...state,
        mutationError: action.payload,
      };
    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
        mutationError: null,
      };
    case "UPDATE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id
            ? { ...contact, ...action.payload }
            : contact,
        ),
        mutationError: null,
      };
    case "TOGGLE_FAVORITE":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload
            ? { ...contact, isFavorite: !contact.isFavorite }
            : contact,
        ),
        mutationError: null,
      };
    case "SOFT_DELETE_CONTACTS":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          action.payload.includes(contact.id)
            ? { ...contact, isDeleted: true }
            : contact,
        ),
        mutationError: null,
      };
    case "RESTORE_CONTACTS":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          action.payload.includes(contact.id)
            ? { ...contact, isDeleted: false }
            : contact,
        ),
        mutationError: null,
      };
    case "PERMANENT_DELETE_CONTACTS":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => !action.payload.includes(contact.id),
        ),
        mutationError: null,
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        fetchError: null,
        mutationError: null,
      };
    default:
      return state;
  }
}
