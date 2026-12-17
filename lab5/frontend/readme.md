# Creating a react Sample App
- run the command npm create vite@latest
- change the title of the index.html, the whole page resets
- inside the main.jsx->createRoot(document.getElementById('root')).render(   
    <App />
)

# React Components

1. js function that must return html contents
2. file must be saved with .jsx
3. filename must start with capital letter eg. App,
Book, User, Product, ProductList
4. component must be render as html tags 
eg <App/> </Book>, <User/> <Product/> <ProductList/>
5. must be closed during rendering

## Hooks 
UseState- it will return two state 
1. variable
2. function
The function can be used to update the variable value.
It is a function that is available in react and it takes default value of variable.
## use state

1. it is the function of react package that eill mamnage page state
2. state means update on page (html) of anything likke button click , validation error , variable value change etc
3. it returns two things 
- variable 
- function

##useEffect
1. it is the fun that will automaticcally execute some code after page load 
2 it also contains a dependency array that will tell how many times useEffect will execute 
3. if it is blanck it execute only one 