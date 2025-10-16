// import { useLocation } from "react-router-dom";
import { Navbar } from '../components/Layout/Header';

export default function UserDash() {

  // useLocation is a function that returns the object passed via the state prop of the navigate function
  // we use it to get the username passed from the Login component
  // const location = useLocation();

  // state is of type any by default, so we cast it to an object with an optional username property
  // const state = location.state as { username?: string } | undefined;

  // if state or state.username is undefined, default to 'Guest'
  // this can happen if the user navigates directly to /dashboard without logging in
  // const username = state?.username ?? 'Guest';

  return (
    <main>
      <Navbar />

      {/* Tab Switch Placeholder */}
      <br/>
      <section className="mb-5 p-4 d-flex">
        <div className="btn-group text-left" role="group" aria-label="Button group with nested dropdown">
          <button type="button" className="btn btn-outline-primary">Browse Resources</button>
          <button type="button" className="btn btn-outline-primary">My Bookings</button>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="content-placeholder text-center p-5 bg-light rounded shadow-sm">
        <h5>Dashboard content area</h5>
        <p>This is where Browse or Bookings view will appear later.</p>
      </section>
    </main>
  );
}
