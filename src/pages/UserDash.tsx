// import { useLocation } from "react-router-dom";
import { Navbar } from '../components/Layout/Header';
import TabSwitch from '../components/Layout/TabSwitch.tsx';
import { useState } from 'react';
import ResourceSection from '../components/userDashboard/ResourceSection.tsx';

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

  // OB-CHANGES:
  // - Converted TabSwitch to  **generic component** (<T extends string>).
  // - It now accepts a dynamic list of tabs instead of hardcoding them.
  // - This allows it to be reused for both UserDash (2 tabs) and AdminDash (3 tabs).
  // -----------------------------------------------------------------------------

  const [activeTab, setActiveTab] = useState<'resources' | 'bookings'>('resources');

  return (
    <div>
      <Navbar />

      <div className="pt-5 mb-4 px-5">
        <TabSwitch
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={[
            { key: 'resources', label: 'Browse Resources' },
            { key: 'bookings', label: 'My Bookings' },
          ]}
        />
      </div>

      {/* Main Content Area */}
      <div hidden={activeTab !== 'resources'} className="mb-3 px-5">
        <ResourceSection />
      </div>

      <div hidden={activeTab !== 'bookings'} className="mb-3 px-5">
        <div className="p-5 bg-white rounded text-center">Bookings view placeholder</div>
      </div>
    </div>
  );
}
