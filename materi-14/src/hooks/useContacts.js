import { useCallback, useEffect, useReducer, useState } from 'react';
import {
  contactsReducer,
  initialContactsState,
} from '../reducer/contactsReducer.js';

/**
 * Custom hook untuk memuat kontak dari fixture lokal dan menyediakan
 * aksi tambah/edit/hapus. Setiap percobaan retry menaikkan `percobaan`
 * sehingga useEffect dijalankan kembali.
 */
export function useContacts() {
  const [state, dispatch] = useReducer(contactsReducer, initialContactsState);
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let masihAktif = true;

    dispatch({ type: 'LOAD_START' });

    fetch('/contacts.json', {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })
      .then((respons) => {
        if (!respons.ok) {
          throw new Error(`Server merespons ${respons.status}.`);
        }
        return respons.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Format data kontak tidak valid.');
        }
        if (masihAktif) {
          dispatch({ type: 'LOAD_SUCCESS', payload: data });
        }
      })
      .catch((error) => {
        if (!masihAktif || error.name === 'AbortError') {
          return;
        }

        const pesan =
          error instanceof TypeError
            ? 'Tidak dapat menghubungi sumber data. Periksa koneksi lalu coba lagi.'
            : error.message || 'Gagal memuat kontak.';

        dispatch({
          type: 'LOAD_ERROR',
          payload: pesan,
        });
      });

    return () => {
      masihAktif = false;
      controller.abort();
    };
  }, [percobaan]);

  const retry = useCallback(() => {
    setPercobaan((nilai) => nilai + 1);
  }, []);

  const tambahKontak = useCallback((kontak) => {
    dispatch({ type: 'CONTACT_ADD', payload: kontak });
  }, []);

  const editKontak = useCallback((kontak) => {
    dispatch({ type: 'CONTACT_EDIT', payload: kontak });
  }, []);

  const hapusKontak = useCallback((id) => {
    dispatch({ type: 'CONTACT_DELETE', payload: id });
  }, []);

  return {
    status: state.status,
    contacts: state.contacts,
    error: state.error,
    retry,
    tambahKontak,
    editKontak,
    hapusKontak,
  };
}
