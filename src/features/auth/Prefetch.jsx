import { store } from '../../App/store';
import { noteApiSlice } from '../notes/notesApiSlice';
import { userApiSlice } from '../users/userApiSlice';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

const Prefetch = () => {
  useEffect(() => {
    store.dispatch(
      noteApiSlice.util.prefetch('getNotes', 'notesList', { force: true }),
    );
    store.dispatch(
      userApiSlice.util.prefetch('getUsers', 'userList', { force: true }),
    );
  }, []);

  return <Outlet />;
};

export default Prefetch;
