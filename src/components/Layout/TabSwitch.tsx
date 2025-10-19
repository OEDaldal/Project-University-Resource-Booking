/**
 * TabSwitch Component
 * - Reusable generic tab-switcher component for navigating between views.
 * - Designed as a "pill" style control where one tab appears active (white background)
 *   and the others share a muted gray background.
 *
 * Dynamic Behavior:
 * - Fully controlled by parent components (like UserDash or AdminDash) through `activeTab` and `onTabChange`.
 * - Generic type `<T extends string>` allows flexibility: you can use any string-based tab keys.
 *
 * Used in:
 *  - UserDash → to switch between “Resources” and “Bookings”
 *  - AdminDash → to switch between “Bookings”, “Resources”, and “Reports”
 *
 * Notes:
 * - The visual style and behavior depend on accompanying CSS (`.tab-pill` and `.pill-option` classes).
 * - Simplified design—no animation or external libraries needed.
 */

export default function TabSwitch<T extends string>({
  activeTab,
  onTabChange,
  tabs,
}: {
  /**
   * activeTab:
   * The currently active tab’s unique key.
   * Example: 'bookings', 'resources', 'reports'
   */
  activeTab: T;

  /**
   * onTabChange:
   * Callback that triggers when a tab is clicked.
   * Receives the clicked tab’s key as an argument so the parent
   * component (like AdminDash) can update its own state.
   */
  onTabChange: (tab: T) => void;

  /**
   * tabs:
   * Array of tab objects, each containing:
   *  - key: internal identifier for logic (e.g., 'resources')
   *  - label: text shown to the user (e.g., 'Manage Resources')
   */
  tabs: { key: T; label: string }[];
}) {
  return (
    /**
     * Outer wrapper — represents the entire “pill” shape.
     * Provides rounded borders and background styling.
     */
    <div className="tab-pill">
      {/* Iterate through all available tabs */}
      {tabs.map((tab) => (
        /**
         * Each tab is a styled button within the main pill.
         * Dynamically applies an `active` class if this tab is selected.
         */
        <button
          key={tab.key} // React key to avoid list rendering warnings
          type="button"
          className={`pill-option ${activeTab === tab.key ? 'active' : ''}`} // Conditionally active
          onClick={() => onTabChange(tab.key)} // Notify parent when user switches tab
        >
          {/* Human-readable label for the tab */}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
