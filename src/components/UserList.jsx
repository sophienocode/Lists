

export default function UserList() {

    const users = [
        {id: 1, name: "Rose", age: 19 },
        {id: 2, name: "Doctor Eggman", age:  64},
        {id: 3, name: "Sonic", age: 20 },
        

    ];



  return (
    <>
      { users.map((user) => (
         <div key={user.id}>
            <h1>Name: { user.name } </h1>
            <h1>Age: { user.age } </h1>
         </div>
      )) }
    </>
  )
}
