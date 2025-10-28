import { useState } from "react";

interface SettingsItemProps {
    label: string;
    value: string;
    onChange: (newValue: string) => void;
}
const SettingsItem = ({ label, value, onChange }: SettingsItemProps) => {
    const [inputValue, setInputValue] = useState(value);
    return (
        <div className="mb-3">
            <label htmlFor={label} className="form-label">
                {label}
            </label>

            <input
                type="text"
                className="form-control border-0 border-bottom"
                id={label}
                value={inputValue}
                onChange={(e) => {
                    setInputValue(e.target.value); // update local input state for immediate UI feedback
                    onChange(e.target.value);
                }}
            />
        </div>
    );
};

export default SettingsItem;