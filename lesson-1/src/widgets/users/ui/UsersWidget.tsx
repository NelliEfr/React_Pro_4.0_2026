import { UsersList, useUsersList } from 'features/usersLists'

export function UsersWidget() {

    const { data, isLoading, error } = useUsersList();

  return (
    <div>
        <h2>Usres Widget</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium asperiores suscipit veniam at enim quam maiores delectus dolorum optio ipsum veritatis porro eos molestiae, quisquam adipisci reprehenderit ut! Id, cupiditate.</p>

        {
          isLoading
          ? <p>Users are loading...</p>
          : <UsersList users={data} />
        }
        
    </div>
  )
}
