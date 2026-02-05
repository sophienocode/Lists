

export default function Array() {

    const usersInfo = [
        {
            useranme: "yashi",
            email: "yashinotlikeyou@gmail.com",
            location: "AU",
        },
        {
            useranme: "Nany",
            email: "yashiactlikewomen@gmail.com",
            location: "USA",
        },
        {
            useranme: "Sophie",
            email: "sophieprotanki@gmail.com",
            location: "PT-BR",
        },
    ];



  return (
    <>
      { usersInfo.map(({ useranme, email, location }, index) => (
         <ul key={index} >  
            <li> {useranme} </li>
             <li> {email} </li>
              <li> {location} </li>
         </ul>
      )) }
    </>
  )
}
  