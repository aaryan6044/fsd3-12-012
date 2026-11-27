import MyButton from "./MyButton";

const User=()=>{
  const data={
name:"Ankit jukku",
age:20,
isAdmin:false,
theme:"dark",
  };
  return (
    <> 
    <h1>Name:{data.name}</h1>
    <h2>Age:{data.age}</h2>
    </>
  );
};

const Book=(props)=>{
  return (
    <>
      <h1>Book name: {props.name}</h1>
      <h2>Price: {props.price}</h2>
      <h3>Author: {props.author}</h3>
    </>
  );
};

function App(){
  const bookData={
    name:"Let us java",
    author:"Yashwant kanitkar",
    price:750,
  }
  return (
    // <>
    // <h1>Welcome to React</h1>
    // <User/>
    // <Book name="let us c"
    //  author="Yashwant kanitkar"
    //   price="355"/>
    //   <Book {...bookData}/>
    // </>
    <>
    <MyButton/>
    <br />
    <MyButton/>
    </>
  )
 
}
export default App;