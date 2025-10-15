// import { useLocation } from "react-router-dom";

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
    <main className="container-fluid p-4">
      {/* Header Placeholder */}
      <section className="mb-4">
        <div className="placeholder-header bg-light text-center py-3 rounded">
          <em>Header component placeholder</em>
        </div>
      </section>

      {/* Tab Switch Placeholder */}
      <section className="mb-4">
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
