import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectUserById } from './userApiSlice';
import EditUserForm from './EditUserForm';
import { useGetUsersQuery } from './userApiSlice';
import { PulseLoader } from 'react-spinners';

const EditUser = () => {
  const { id } = useParams();

  const { user } = useGetUsersQuery('userList', {
    selectFromResult: ({ data }) => ({
      user: data?.entities[id],
    }),
  });

  if (!user) return <PulseLoader color="#fff" />;

  const content = <EditUserForm user={user} />;

  return content;
};

export default EditUser;
