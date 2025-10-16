// import { useLocation } from "react-router-dom";
import { Navbar } from '../components/Layout/Header';
import TabSwitch from '../components/Layout/TabSwitch.tsx';
import { useState } from 'react';

export default function UserDash() {

  // useLocation is a function that returns the object passed via the state prop of the navigate function
  // we use it to get the username passed from the Login component
  // const location = useLocation();

  // state is of type any by default, so we cast it to an object with an optional username property
  // const state = location.state as { username?: string } | undefined;

  // if state or state.username is undefined, default to 'Guest'
  // this can happen if the user navigates directly to /dashboard without logging in
  // const username = state?.username ?? 'Guest';

  // State to manage the active tab, defaulting to 'resources'
  // These values are passed to the TabSwitch component
  // and used to conditionally render the main content area
  const [activeTab, setActiveTab] = useState<'resources' | 'bookings'>('resources');

  return (
    <div>
      <Navbar />

      <div className="pt-5 mb-4 px-5">
        <TabSwitch activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div hidden={activeTab !== 'resources'} className="mb-3 px-5">
        <div className="p-5 bg-light rounded text-center">
          Browse view placeholder
        </div>
      </div>

      <div hidden={activeTab !== 'bookings'} className="mb-3 px-5">
        <div className="p-5 bg-light rounded text-center">
          Bookings view placeholder
        </div>
      </div>
    </div>
  );
}
