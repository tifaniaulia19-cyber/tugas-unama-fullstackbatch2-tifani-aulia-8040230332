// State awal: belum ada request yang berjalan.
export const initialContactsState = {
  status: 'idle', // idle | loading | success | error
  contacts: [],
  error: null,
};

/**
 * Reducer kontak menangani pemuatan data dan operasi lokal:
 * tambah, edit, serta hapus. Semua perubahan hanya bertahan
 * selama aplikasi aktif (tidak disimpan ke backend).
 */
export function contactsReducer(state, action) {
  switch (action.type) {
    case 'LOAD_START':
      return {
        ...state,
        status: 'loading',
        error: null,
      };

    case 'LOAD_SUCCESS':
      return {
        ...state,
        status: 'success',
        contacts: action.payload,
        error: null,
      };

    case 'LOAD_ERROR':
      return {
        ...state,
        status: 'error',
        error: action.payload,
      };

    case 'CONTACT_ADD':
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
      };

    case 'CONTACT_EDIT':
      // ID dipertahankan; hanya field yang dikirim yang diganti.
      return {
        ...state,
        contacts: state.contacts.map((kontak) =>
          kontak.id === action.payload.id ? action.payload : kontak
        ),
      };

    case 'CONTACT_DELETE':
      return {
        ...state,
        contacts: state.contacts.filter((kontak) => kontak.id !== action.payload),
      };

    default:
      return state;
  }
}
