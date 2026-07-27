import { useSelector } from 'react-redux';
import { useGetUsersQuery } from '../users/userApiSlice';
import EditNoteForm from './EditNoteForm';
import { useParams } from 'react-router-dom';
import { selectNoteById } from './notesApiSlice';

const EditNote = () => {
  const { id } = useParams();
  const note = useSelector((state) => selectNoteById(state, id));

  const { users } = useGetUsersQuery('usersList', {
    selectFromResult: ({ data }) => ({
      users: data?.ids.map((id) => data?.entities[id]),
    }),
  });

  const content =
    note && users?.length ? (
      <EditNoteForm note={note} users={users} />
    ) : (
      <p>Loading...</p>
    );

  return content;
};
export default EditNote;
