
/* 

In React, you will render lists with some type of loop. The JavaScript map()
array method is generally the preferred method.


*/

import Array from "./components/Array"
import Lists from "./components/Lists"
import ProductList from "./components/ProductList"
import UserList from "./components/UserList"


function App() {


  return (
    <>
      <Lists />
      <hr />
      <Array />
      <hr />
      <UserList  />
      <hr />
      <ProductList />
      
    </>
  )
}

export default App
