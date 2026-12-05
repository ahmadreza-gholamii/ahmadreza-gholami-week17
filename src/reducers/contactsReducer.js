export const initialState = {
  contacts: [],
  loading: false,
  error: null,
};
export function contactsReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null,
      };
    case "FETCH_SUCCESS":
      return {
        ...state,
        contacts: action.payload,
        loading: false,
        error: null,
      };
    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
      };
    case "UPDATE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id
            ? { ...contact, ...action.payload }
            : contact,
        ),
      };
    case "TOGGLE_FAVORITE":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload
            ? { ...contact, isFavorite: !contact.isFavorite }
            : contact,
        ),
      };
    case "SOFT_DELETE_CONTACTS":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          action.payload.includes(contact.id)
            ? { ...contact, isDeleted: true }
            : contact,
        ),
      };
    case "RESTORE_CONTACTS":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          action.payload.includes(contact.id)
            ? { ...contact, isDeleted: false }
            : contact,
        ),
      };
    case "PERMANENT_DELETE_CONTACTS":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => !action.payload.includes(contact.id),
        ),
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
}
