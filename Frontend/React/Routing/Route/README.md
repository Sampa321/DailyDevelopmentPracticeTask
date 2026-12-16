React has SPA behaviour.
SPA - Single Page Application
   - means application will be loaded once, after that even if we change the route it wont trigger reload


Routing in React
- npm i react-router-dom
 - wrap whole <App> inside <BrowserRouter>

  means - <BrowserRouter><App></BrowserRouter>


Routes - Route

<Routes>
    <Route/>
    <Route/>
    <Route/>
    <Route/>
</Routes>
 

 - npm i react-icons

code - spliting/ Dynamic bundling / lazy loading
   - breaking the large js bundle into smaller pieces so they load only when needed
   - initial bundle size less
   - faster load
   - less load on bundle arrival


lazy() 
- lazy is a function provided by react
  - it lets you load a components only when it actually needed


# controlled Components
 - a form element which value is controlled by react state
 - We use state variable for updating form value


# High order components
- these are the components which takes another component as input and return a new component with more features


# UseMemo
 - a React hook that remembers the result of a heavy calculation between re renders
const val = useMemo(fn,[dependency])



# Props driling
 - it occurs when you props are passed through multiple layers of component unneccessarily to reach a nested component
 App.jsx -> About.jsx -> Hero.jsx -> Card.jsx -> showDetail.jsx
 App.jsx -> Context API -> showDetails.jsx

 soln-
   context API
   State Management lib(Redux)


 Taks :------------------
- pagination
- userMemo practice
- context api application
- HOC
- Props driling


# UseRef
  - useRef persists a value accross re-renders
  - const ref = useRef(initial value)
for access - ref.current for update - ref.current = new value


# API for products
 - https://dummyjson.com/products/search?q=


# Debouncing
- Debouncing is a technique that delays a function’s execution until the user stops triggering an event for a specified amount of time.


# axios
 - alternative for fetch func
 - npm i axios
 - const response = await axios.get( "https://jsonplaceholder.typicode.com/users" )

# why axios better?
 - automatic json parsing
 - easy config -Axios automatically rejects for HTTP errors like 404 and 500
 - 


# useState vs UseRef
 - whenever state variable changes it triggers a re-render
 - whenever useRef variable changes it doesnt trigger a re-render
 - useRef persist values accross re-render
 - useState is associated with the variables which are used in Ui showcase
 - useRef is associated with the variables which are not used in UI showcase