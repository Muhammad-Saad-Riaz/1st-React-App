import Header from "./components/Header.jsx";
import List_Item from "./components/List_Item.jsx";

function App() {

  return (
    <>
      <Header/>
      <ul>
        <List_Item title="Item 1"/>
        <List_Item title="Item 2"/>
        <List_Item title="Item 3"/>
      </ul>
    </>
  )
}

export default App
