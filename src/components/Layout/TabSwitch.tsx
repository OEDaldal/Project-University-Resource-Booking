import React from 'react';

/**
 * OB-CHANGES:
 * - Simplified design by removing the sliding animation.
 * - Only the active tab now appears with a white background
 *   (inner pill effect), while inactive tabs share the gray
 *   background of the main pill.
 * - The component is generic (<T extends string>), allowing
 *   it to work with any number or type of tabs (2, 3, or more).
 *
 * Used in:
 *  - UserDash (for switching between “Resources” and “Bookings”)
 *  - AdminDash (for switching between “Bookings”, “Resources”, “Reports”)
 */

export default function TabSwitch<T extends string>({
  activeTab,
  onTabChange,
  tabs,
}: {
  /**
   * activeTab:
   * A string key that identifies which tab is currently active.
   * Example: 'bookings', 'resources', 'reports'
   */
  activeTab: T;

  /**
   * onTabChange:
   * Callback function triggered when a user clicks on a tab.
   * It passes the key of the clicked tab back to the parent component,
   * allowing the parent to update its `activeTab` state.
   */
  onTabChange: (tab: T) => void;

  /**
   * tabs:
   * An array defining the available tabs.
   * Each object includes:
   *  - key: the internal identifier (e.g., 'bookings')
   *  - label: the display name shown in the button (e.g., 'Manage Bookings')
   *
   * Example:
   *  [
   *    { key: 'bookings', label: 'Manage Bookings' },
   *    { key: 'resources', label: 'Manage Resources' },
   *    { key: 'reports', label: 'Reports & Stats' }
   *  ]
   */
  tabs: { key: T; label: string }[];
}) {
  return (
    /**
     * Outer container for the entire tab switcher.
     * The `.tab-pill` CSS class provides:
     *  - Rounded background “pill” shape
     *  - Light gray background
     *  - Padding and spacing between inner buttons
     */
    <div className="tab-pill">
      {tabs.map((tab) => (
        /**
         * Each tab is represented as a button inside the main pill.
         * The `active` class is applied to the button whose key
         * matches the current `activeTab`.
         *
         * - Inactive tabs share the main pill’s background.
         * - Active tab shows a white background (inner pill).
         */
        <button
          key={tab.key} // Unique key for React rendering
          type="button"
          className={`pill-option ${activeTab === tab.key ? 'active' : ''}`}
          onClick={() => onTabChange(tab.key)} // Notify parent on click
        >
          {/* Display label text for the tab */}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
