import { useGetUsersQuery } from '../users/userApiSlice';
import NewNoteForm from './NewNoteForm';

const NewNote = () => {
  const { users } = useGetUsersQuery('usersList', {
    selectFromResult: ({ data }) => ({
      users: data?.ids.map((id) => data?.entities[id]),
    }),
  });

  const content = users?.length ? (
    <NewNoteForm users={users} />
  ) : (
    <p>Loading...</p>
  );

  return content;
};

export default NewNote;
