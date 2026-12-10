import { useMemo, useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import ContactList from './components/ContactList.jsx';
import Header from './components/Header.jsx';
import { useContacts } from './hooks/useContacts.js';

function buatId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `kontak-${crypto.randomUUID()}`;
  }

  return `kontak-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const {
    status,
    contacts,
    error,
    retry,
    tambahKontak,
    editKontak,
    hapusKontak,
  } = useContacts();

  const [editId, setEditId] = useState(null);

  const kontakDiedit = useMemo(
    () => contacts.find((kontak) => kontak.id === editId) ?? null,
    [contacts, editId]
  );

  const simpan = (nilai) => {
    if (editId) {
      // ID tetap sama saat edit.
      editKontak({ ...nilai, id: editId });
      setEditId(null);
      return;
    }

    tambahKontak({ ...nilai, id: buatId() });
  };

  const hapus = (id) => {
    hapusKontak(id);

    if (editId === id) {
      setEditId(null);
    }
  };

  return (
    <main className="halaman">
      <Header />

      <div className="tata-letak">
        <ContactForm
          key={kontakDiedit ? kontakDiedit.id : 'baru'}
          kontakDiedit={kontakDiedit}
          onSimpan={simpan}
          onBatalEdit={() => setEditId(null)}
        />

        <ContactList
          status={status}
          contacts={contacts}
          error={error}
          retry={retry}
          onEdit={(kontak) => setEditId(kontak.id)}
          onHapus={hapus}
          editingId={editId}
        />
      </div>

      <p className="catatan">
        Perubahan kontak hanya tersimpan selama aplikasi aktif. Muat ulang
        halaman untuk kembali ke isi fixture.
      </p>
    </main>
  );
}
