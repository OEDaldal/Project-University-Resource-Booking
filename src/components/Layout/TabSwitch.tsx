// The button to switch between tabs in the layout

// Custom type for tab keys
type TabKey = 'resources' | 'bookings';

// Props for the TabSwitch component
interface TabSwitchProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export default function TabSwitch({ activeTab, onTabChange }: TabSwitchProps) {
  return (

    // Custom and existing CSS classes for styling
    <div className="tab-pill d-inline-flex position-relative rounded-pill p-1">

      {/* Buttons to switch between tabs
      Checks which tab is active
      Conditional styling for highlighting
      onClick calls the function to activate the selected tab*/}
      <button
        type="button"
        className={`pill-option btn ${activeTab === 'resources' ? 'active' : ''}`}
        onClick={() => onTabChange('resources')}
        >Browse Resources</button>

      <button
        type="button"
        className={`pill-option btn ${activeTab === 'bookings' ? 'active' : ''}`}
        onClick={() => onTabChange('bookings')}
        >My Bookings</button>

      {/* The sliding highlight effect with custom CSS classes */}
      <span
        className={`pill-slider ${activeTab === 'bookings' ? 'right' : 'left'}`}
        />
    </div>
  );
}