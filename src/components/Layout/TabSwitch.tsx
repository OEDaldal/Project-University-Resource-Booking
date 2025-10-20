// Reusable generic tab-switcher component for navigating between views.
// Designed as a "pill" style control where one tab appears active (white background)
// and the others share a muted gray background.

export default function TabSwitch<T extends string>({
  activeTab,
  onTabChange,
  tabs,
}: {
  //activeTab: The currently active tab’s unique key.
  activeTab: T;

  // onTabChange: Callback that triggers when a tab is clicked.
  // Receives the clicked tab’s key as an argument so the parent component can update its own state.
  onTabChange: (tab: T) => void;

  // Array of Tab objects
  tabs: { key: T; label: string }[];
}) {
  return (
    // Outer wrapper — represents the entire “pill” shape.
    <div className="tab-pill">
      {/* Iterate through all available tabs */}
      {tabs.map((tab) => (
        //Dynamically apply `active` class if this tab is selected.
        <button
          key={tab.key} // React key to avoid list rendering warnings
          type="button"
          className={`pill-option ${activeTab === tab.key ? 'active' : ''}`} // Conditionally active
          onClick={() => onTabChange(tab.key)} // Notify parent when user switches tab
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
