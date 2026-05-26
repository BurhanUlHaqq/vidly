import React, { Component } from "react";
import Movies from "./components/movies";
import "./App.css";
import Navbar from "./components/navbar";
import { Redirect, Route, Switch } from "react-router-dom";
import Customers from "./components/customers";
import Rentals from "./components/rentals";
import Page404 from "./components/page404";
import Movie from "./components/movie";

class App extends Component {
  render() {
    return (
      <React.Fragment>
        <Navbar />
        <main className="container">
          <Switch>
            <Route path="/movies/:id" component={Movie} />
            <Route path="/movies" component={Movies} />            
            <Route path="/customers" component={Customers} />
            <Route path="/rentals" component={Rentals} />
            <Route path="/404" component={Page404} />
            <Redirect from="/" to="/movies" />

            <Redirect to="/404" />
            <Movies />
          </Switch>
        </main>
      </React.Fragment>
    );
  }
}

export default App;
