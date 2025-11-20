import logo from './logo.svg';
// import './App.css';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useHistory,
  Redirect
} from "react-router-dom";
import Login from './Pages/Login';
import { createContext, useEffect, useState } from "react";
import { project_token } from './Config';
import { Toast } from './Functions/function';
import Home from './Pages/Home';
import Jobs from './Pages/Jobs';
import Job from './Pages/Job';
import Registration from './Pages/Registration';
import JobPosting from './Pages/JobPosting';
import Event from './Pages/Event';
import SubmitApplication from './Pages/SubmitApplication';
import Profile from './Pages/Profile';
import MyApplications from './Pages/MyApplications';
import AlertDismissible from './Components/AlertDismissible';


export const Context = createContext()

function App() {

  const [Alert, setAlert] = useState({
    active: false,
    message: '',
    variant: '',
    icon: '',
    title: '',
    duration: null
  })

  const [isSidebarOpen, setisSidebarOpen] = useState(true)
  const [adminUser, setAdminUser] = useState(localStorage.getItem(project_token) && JSON.parse(localStorage.getItem(project_token))?.is_superuser)
  const [token, setToken] = useState(localStorage.getItem(project_token) && JSON.parse(localStorage.getItem(project_token)))

  // console.log("token ", token)
  // console.log("token ", token ? true : false)


  return (
    <Context.Provider
      value={{
        isSidebarOpen, setisSidebarOpen,
        Alert, setAlert,
        token, setToken,
        adminUser, setAdminUser
      }}
    >
      <Router>
        {/* <Toast /> */}
        {token ?
          <Switch>

            {token.token == "guest" ?
              <Route exact path="/profile"><Login /></Route>
              :
              <Route exact path="/profile"><Profile /></Route>

            }

            <Route exact path="/"><Login /></Route>

            <Route exact path="/home"><Home /></Route>
            <Route exact path="/jobs"><Jobs /></Route>
            <Route exact path="/job/:id"><Job /></Route>
            <Route exact path="/event/:id"><Event /></Route>
            <Route exact path="/registration/:type"><Registration /></Route>

            <Route exact path="/submit-application/:application/:id"><SubmitApplication /></Route>
            <Route exact path="/my-application/:type"><MyApplications /></Route>


            <Route exact path="/job-post"><JobPosting /></Route>


            {/* <Route path="/auction" component={}></Route>
              <Route path="/edit-auction/:id" component={}></Route> */}


            <Route><Error404 /></Route>
          </Switch>
          :
          <Switch>

            {/* <Route path="/bid-room/:obj" component={Bidroom}></Route>
            <Route path="/bid-room" component={Bidroom}></Route> */}
            <Route exact path="/registration/:type"><Registration /></Route>
            <Route exact path="/"><Login /></Route>
            <Redirect to="/" />
          </Switch>
        }
      </Router>
    </Context.Provider>
  );


}

export default App;



function Error404() {
  return (
    <div
      style={{
        color: "black",
        height: "100vh",
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          color: "white",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <span
          style={{
            justifyContent: "center",
            backgroundRepeat: "no-repeat",
            width: "300px",
            height: "100px",
            display: "flex",
            color: "black",
          }}
        >
          {/* backgroundImage:`url(${Image404})`, */}
          {/* <img src={Image404} /> */}
        </span>
        <b style={{ color: "black" }}>Page Not Found</b>

        <span style={{ color: "black" }}>
          The page you are looking for was not found.
        </span>
        <span
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
          }}
        >
          Please go back to previous page or{" "}
          <a href="/" style={{ color: "green" }}>
            {" "}
            &nbsp;Go to Home
          </a>
        </span>
      </div>
    </div>
  );
}

